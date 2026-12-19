import jwt from "jsonwebtoken";
import pool from "../Config/Database.js";

export const STAFF_ROLES = Object.freeze([
  "Super Admin",
  "Admin",
  "Document Officer",
  "Member Support Officer",
  "Investment Officer",
  "QA Officer",
]);

const ROLE_PERMISSIONS = Object.freeze({
  "Super Admin": ["*"],
  Admin: [
    "dashboard.read",
    "members.read", "members.update_limited",
    "documents.read", "documents.upload", "documents.review",
    "investments.read", "investments.create", "investments.update",
    "community.manage", "notifications.send",
    "staff.manage", "audit.read", "reports.read", "settings.manage",
  ],
  "Document Officer": [
    "dashboard.read", "members.read",
    "documents.read", "documents.upload", "documents.review",
  ],
  "Member Support Officer": [
    "dashboard.read", "members.read", "members.update_limited",
  ],
  "Investment Officer": [
    "dashboard.read", "members.read", "investments.read",
    "investments.create", "investments.update", "reports.investments",
  ],
  "QA Officer": ["testing.access"],
});

export function normalizeRole(role = "") {
  return String(role).trim().toLowerCase().replace(/\s+/g, "_");
}

export function permissionsForRole(role) {
  return ROLE_PERMISSIONS[role] || [];
}

export function hasPermission(role, permission) {
  const permissions = permissionsForRole(role);
  return permissions.includes("*") || permissions.includes(permission);
}

// Verifies the JWT and re-reads the staff record on every protected request.
// This makes approval, role and active-status changes effective immediately.
export async function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.slice(7)
    : null;
  if (!token) return res.status(401).json({ message: "Staff sign-in is required." });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload.sub || !payload.role) {
      return res.status(401).json({ message: "Your session is invalid. Please sign in again." });
    }

    const result = await pool.query(
      `SELECT id, full_name, email, role, approved, email_verified, active
       FROM staff WHERE id = $1`,
      [payload.sub],
    );
    const account = result.rows[0];
    if (!account || !account.active || !account.email_verified || !account.approved) {
      return res.status(401).json({ message: "This staff session is no longer authorised. Please sign in again." });
    }
    if (normalizeRole(account.role) !== normalizeRole(payload.role)) {
      return res.status(401).json({ message: "Your staff role has changed. Please sign in again." });
    }
    if (!STAFF_ROLES.includes(account.role)) {
      return res.status(403).json({ message: "This staff role is not configured for portal access." });
    }

    req.auth = {
      ...payload,
      sub: String(account.id),
      role: account.role,
      fullName: account.full_name,
      email: account.email,
      permissions: permissionsForRole(account.role),
    };
    next();
  } catch (error) {
    if (["JsonWebTokenError", "TokenExpiredError", "NotBeforeError"].includes(error.name)) {
      return res.status(401).json({ message: "Your staff session is invalid or expired. Please sign in again." });
    }
    next(error);
  }
}

export function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.auth || !hasPermission(req.auth.role, permission)) {
      return res.status(403).json({ message: "You do not have permission to perform this action." });
    }
    next();
  };
}

export function allowRoles(...roles) {
  const allowed = roles.map(normalizeRole);
  return (req, res, next) => {
    if (!req.auth || !allowed.includes(normalizeRole(req.auth.role))) {
      return res.status(403).json({ message: "You do not have permission to access this resource." });
    }
    next();
  };
}
