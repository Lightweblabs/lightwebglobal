import bcrypt from "bcryptjs";
import {
  generateOTP as makeCode,
  hashOTP as hashCode,
} from "../Utilities/generateOTP.js";
import jwt from "jsonwebtoken";
import pool from "../Config/Database.js";
import {
  sendAdminOtpEmail,
  sendStaffVerificationEmail,
} from "../Services/emailSender.js";
import {
  STAFF_ROLES,
  normalizeRole,
  permissionsForRole,
} from "../Middleware/Authorization.js";

const safeStaff = (row) => ({
  id: row.id,
  fullName: row.full_name,
  email: row.email,
  role: row.role,
  permissions: permissionsForRole(row.role),
  approved: row.approved,
  emailVerified: row.email_verified,
  active: row.active,
  createdAt: row.created_at,
});
const signStaff = (row) =>
  jwt.sign(
    {
      sub: String(row.id),
      role: normalizeRole(row.role),
      staffId: String(row.id),
      fullName: row.full_name,
      email: row.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.ADMIN_JWT_EXPIRES_IN || "4h" },
  );

export async function bootstrapInitialAdmin() {
  const email = process.env.INITIAL_ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.INITIAL_ADMIN_PASSWORD;
  if (!email && !password) return;
  if (!email || !password || password.length < 12)
    throw new Error(
      "Set both INITIAL_ADMIN_EMAIL and INITIAL_ADMIN_PASSWORD (at least 12 characters), or leave both unset.",
    );
  const exists = await pool.query(
    "SELECT id FROM staff WHERE role IN ('Admin','Super Admin') LIMIT 1",
  );
  if (exists.rowCount) return;
  const emailOwner = await pool.query("SELECT role FROM staff WHERE email=$1", [
    email,
  ]);
  if (emailOwner.rowCount)
    throw new Error(
      "INITIAL_ADMIN_EMAIL already belongs to a non-Admin staff account. Choose the intended administrator email before startup.",
    );
  const hash = await bcrypt.hash(password, 12);
  await pool.query(
    `INSERT INTO staff(full_name,email,password_hash,role,approved,email_verified,active)
    VALUES($1,$2,$3,'Super Admin',TRUE,TRUE,TRUE) ON CONFLICT(email) DO NOTHING`,
    [
      process.env.INITIAL_ADMIN_NAME || "Lightweb Global Administrator",
      email,
      hash,
    ],
  );
  console.log(
    "Initial administrator account provisioned from environment configuration.",
  );
}

export async function adminLogin(req, res, next) {
  try {
    const email = String(req.body.email || "")
      .toLowerCase()
      .trim();
    const password = req.body.password;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    const result = await pool.query(
      "SELECT * FROM staff WHERE email=$1 AND role IN ('Admin','Super Admin')",
      [email],
    );
    const admin = result.rows[0];
    if (
      !admin ||
      !admin.active ||
      !admin.approved ||
      !admin.email_verified ||
      !(await bcrypt.compare(password, admin.password_hash))
    )
      return res
        .status(401)
        .json({
          message:
            "Administrator credentials are incorrect or the account is unavailable.",
        });
    const code = makeCode();
    const codeHash = hashCode(code);
    await pool.query("DELETE FROM staff_login_challenges WHERE staff_id=$1", [
      admin.id,
    ]);
    await pool.query(
      "INSERT INTO staff_login_challenges(staff_id,code_hash,expires_at) VALUES($1,$2,NOW()+INTERVAL '10 minutes')",
      [admin.id, codeHash],
    );
    let delivered;
    try {
      delivered = await sendAdminOtpEmail({
        email: admin.email,
        fullName: admin.full_name,
        code,
      });
    } catch (mailError) {
      // Remove only this request's challenge; do not delete a newer concurrent login challenge.
      await pool.query(
        "DELETE FROM staff_login_challenges WHERE staff_id=$1 AND code_hash=$2",
        [admin.id, codeHash],
      );
      throw Object.assign(
        new Error("We couldn't send your administrator sign-in code. Please try again later."),
        { status: 503, cause: mailError },
      );
    }
    const payload = {
      message: "A sign-in code has been sent to your registered company email.",
      challengeRequired: true,
      email: admin.email,
    };
    if (!delivered && process.env.NODE_ENV !== "production")
      payload.developmentCode = code;
    res.json(payload);
  } catch (error) {
    next(error);
  }
}

export async function verifyAdminOtp(req, res, next) {
  try {
    const email = String(req.body.email || "")
      .toLowerCase()
      .trim();
    const code = String(req.body.code || "");
    if (!email || !/^\d{6}$/.test(code))
      return res
        .status(400)
        .json({ message: "Enter the email address and 6-digit code." });
    const result = await pool.query(
      `SELECT s.*, c.id AS challenge_id, c.code_hash, c.expires_at, c.attempts
      FROM staff s JOIN staff_login_challenges c ON c.staff_id=s.id
      WHERE s.email=$1 AND s.role IN ('Admin','Super Admin') ORDER BY c.created_at DESC LIMIT 1`,
      [email],
    );
    const admin = result.rows[0];
    if (
      !admin ||
      !admin.active ||
      !admin.approved ||
      !admin.email_verified ||
      new Date(admin.expires_at) <= new Date() ||
      admin.attempts >= 5 ||
      admin.code_hash !== hashCode(code)
    ) {
      if (admin?.challenge_id)
        await pool.query(
          "UPDATE staff_login_challenges SET attempts=attempts+1 WHERE id=$1",
          [admin.challenge_id],
        );
      return res
        .status(401)
        .json({
          message:
            "The sign-in code is invalid or expired. Please sign in again.",
        });
    }
    await pool.query("DELETE FROM staff_login_challenges WHERE id=$1", [
      admin.challenge_id,
    ]);
    const token = signStaff(admin);
    await pool.query(
      "INSERT INTO audit_log(actor_staff_id,action,entity_type,entity_id) VALUES($1,'ADMIN_LOGIN','staff',$1)",
      [admin.id],
    );
    res.json({
      token,
      user: { ...safeStaff(admin), accountType: "Administrator" },
    });
  } catch (error) {
    next(error);
  }
}

export async function staffLogin(req, res, next) {
  try {
    const email = String(req.body.email || "")
      .toLowerCase()
      .trim();
    const password = req.body.password;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    const result = await pool.query(
      "SELECT * FROM staff WHERE email=$1 AND role NOT IN ('Admin','Super Admin')",
      [email],
    );
    const staff = result.rows[0];
    if (!staff || !(await bcrypt.compare(password, staff.password_hash)))
      return res
        .status(401)
        .json({ message: "Email or password is incorrect." });
    if (!staff.email_verified)
      return res
        .status(403)
        .json({ message: "Please verify your staff email before signing in." });
    if (!staff.approved)
      return res
        .status(403)
        .json({ message: "Your staff account is awaiting Admin approval." });
    if (!staff.active)
      return res
        .status(403)
        .json({ message: "Your staff account is inactive. Contact an Admin." });
    res.json({
      token: signStaff(staff),
      user: { ...safeStaff(staff), accountType: "Staff" },
    });
  } catch (error) {
    next(error);
  }
}

export async function createStaff(req, res, next) {
  try {
    const { fullName, email, password } = req.body;
    const role = req.body.role || "Member Support Officer";
    if (!STAFF_ROLES.includes(role) || ["Admin", "Super Admin"].includes(role))
      return res
        .status(400)
        .json({ message: "Choose a valid operational Staff role." });
    if (
      ![fullName, email, password].every(
        (v) => typeof v === "string" && v.trim(),
      )
    )
      return res
        .status(400)
        .json({
          message: "Full name, email and temporary password are required.",
        });
    if (password.length < 12)
      return res
        .status(400)
        .json({
          message: "Use a temporary password of at least 12 characters.",
        });
    const normalized = email.toLowerCase().trim();
    const code = makeCode();
    const result = await pool.query(
      `INSERT INTO staff(full_name,email,password_hash,role,approved,email_verified,active,verification_code_hash,verification_expires_at,created_by)
      VALUES($1,$2,$3,$4,FALSE,FALSE,TRUE,$5,NOW()+INTERVAL '15 minutes',$6) RETURNING *`,
      [
        fullName.trim(),
        normalized,
        await bcrypt.hash(password, 12),
        role,
        hashCode(code),
        req.auth.sub,
      ],
    );
    try {
      const delivered = await sendStaffVerificationEmail({
        email: normalized,
        fullName: fullName.trim(),
        code,
      });
      await pool.query(
        "INSERT INTO audit_log(actor_staff_id,action,entity_type,entity_id) VALUES($1,'STAFF_CREATED','staff',$2)",
        [req.auth.sub, String(result.rows[0].id)],
      );
      const response = {
        message:
          "Staff account created. The staff member must verify their email and then await Admin approval.",
        staff: safeStaff(result.rows[0]),
        emailSent: delivered,
      };
      if (!delivered && process.env.NODE_ENV !== "production")
        response.developmentCode = code;
      res.status(201).json(response);
    } catch (mailError) {
      await pool.query("DELETE FROM staff WHERE id=$1", [result.rows[0].id]);
      throw Object.assign(
        new Error(
          "Staff account was not retained because the verification email could not be sent.",
        ),
        { status: 503, cause: mailError },
      );
    }
  } catch (error) {
    if (error.code === "23505")
      return res
        .status(409)
        .json({ message: "A staff account with this email already exists." });
    next(error);
  }
}

export async function verifyStaffEmail(req, res, next) {
  try {
    const email = String(req.body.email || "")
      .toLowerCase()
      .trim();
    const code = String(req.body.code || "");
    if (!email || !/^\d{6}$/.test(code))
      return res
        .status(400)
        .json({ message: "Enter the email address and 6-digit code." });
    const result = await pool.query(
      `UPDATE staff SET email_verified=TRUE,verification_code_hash=NULL,verification_expires_at=NULL,updated_at=NOW()
      WHERE email=$1 AND role NOT IN ('Admin','Super Admin') AND verification_code_hash=$2 AND verification_expires_at>NOW() RETURNING id`,
      [email, hashCode(code)],
    );
    if (!result.rowCount)
      return res
        .status(400)
        .json({ message: "The verification code is invalid or expired." });
    res.json({
      message:
        "Staff email verified. The account will be available after Admin approval.",
    });
  } catch (error) {
    next(error);
  }
}

export async function listStaff(_req, res, next) {
  try {
    const result = await pool.query(
      "SELECT id,full_name,email,role,approved,email_verified,active,created_at FROM staff ORDER BY created_at DESC",
    );
    res.json({ staff: result.rows.map(safeStaff) });
  } catch (error) {
    next(error);
  }
}
export async function updateStaffApproval(req, res, next) {
  try {
    const approved = req.body.approved;
    if (typeof approved !== "boolean")
      return res
        .status(400)
        .json({ message: "Approval must be true or false." });
    const result = await pool.query(
      `UPDATE staff SET approved=$1,approved_by=$2,approved_at=CASE WHEN $1 THEN NOW() ELSE NULL END,updated_at=NOW()
      WHERE id=$3 AND role NOT IN ('Admin','Super Admin') RETURNING *`,
      [approved, req.auth.sub, req.params.id],
    );
    if (!result.rowCount)
      return res.status(404).json({ message: "Staff account not found." });
    await pool.query(
      "INSERT INTO audit_log(actor_staff_id,action,entity_type,entity_id,details) VALUES($1,$2,'staff',$3,$4)",
      [
        req.auth.sub,
        approved ? "STAFF_APPROVED" : "STAFF_UNAPPROVED",
        String(req.params.id),
        JSON.stringify({ email: result.rows[0].email }),
      ],
    );
    res.json({
      message: approved
        ? "Staff account approved."
        : "Staff approval withdrawn.",
      staff: safeStaff(result.rows[0]),
    });
  } catch (error) {
    next(error);
  }
}
export async function updateStaffStatus(req, res, next) {
  try {
    const active = req.body.active;
    if (typeof active !== "boolean")
      return res.status(400).json({ message: "Active must be true or false." });
    const result = await pool.query(
      "UPDATE staff SET active=$1,updated_at=NOW() WHERE id=$2 AND role NOT IN ('Admin','Super Admin') RETURNING *",
      [active, req.params.id],
    );
    if (!result.rowCount)
      return res.status(404).json({ message: "Staff account not found." });
    await pool.query(
      "INSERT INTO audit_log(actor_staff_id,action,entity_type,entity_id) VALUES($1,$2,'staff',$3)",
      [
        req.auth.sub,
        active ? "STAFF_ACTIVATED" : "STAFF_DEACTIVATED",
        String(req.params.id),
      ],
    );
    res.json({
      message: active
        ? "Staff account activated."
        : "Staff account deactivated.",
      staff: safeStaff(result.rows[0]),
    });
  } catch (error) {
    next(error);
  }
}
export async function updateStaffRole(req, res, next) {
  try {
    const { role } = req.body;
    if (
      !STAFF_ROLES.includes(role) ||
      ["Admin", "Super Admin"].includes(role)
    ) {
      return res
        .status(400)
        .json({ message: "Choose a valid operational Staff role." });
    }
    const result = await pool.query(
      `UPDATE staff SET role=$1,updated_at=NOW()
       WHERE id=$2 AND role NOT IN ('Admin','Super Admin') RETURNING *`,
      [role, req.params.id],
    );
    if (!result.rowCount)
      return res.status(404).json({ message: "Staff account not found." });
    await pool.query(
      `INSERT INTO audit_log(actor_staff_id,action,entity_type,entity_id,details)
       VALUES($1,'STAFF_ROLE_CHANGED','staff',$2,$3)`,
      [req.auth.sub, String(req.params.id), JSON.stringify({ role })],
    );
    res.json({
      message: "Staff role updated. The new permissions apply immediately.",
      staff: safeStaff(result.rows[0]),
    });
  } catch (error) {
    next(error);
  }
}

export async function listAuditLog(_req, res, next) {
  try {
    const result =
      await pool.query(`SELECT a.id,a.action,a.entity_type,a.entity_id,a.details,a.created_at,s.full_name AS actor_name,s.email AS actor_email
    FROM audit_log a LEFT JOIN staff s ON s.id=a.actor_staff_id ORDER BY a.created_at DESC LIMIT 200`);
    res.json({ events: result.rows });
  } catch (error) {
    next(error);
  }
}
