import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import pool from "../Config/Database.js";
import generateMID from "../Utilities/generateMID.js";
import cloudinary, { isCloudinaryConfigured } from "../Config/Cloudinary.js";
import { sendVerificationEmail } from "../Services/emailSender.js";

const publicUser = (u) => ({
  id: u.id, memberId: u.member_id, fullName: u.full_name, email: u.email,
  accountType: u.account_type, phone: u.phone, country: u.country, city: u.city,
  occupation: u.occupation, company: u.company, profilePicture: u.profile_picture,
  emailVerified: u.email_verified,
});
const tokenFor = (u) => jwt.sign(
  { sub: String(u.id), role: "member", accountType: u.account_type },
  process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "8h" }
);
async function uploadProfilePicture(dataUrl) {
  if (!dataUrl) return null;
  if (typeof dataUrl !== "string" || !/^data:image\/(png|jpeg|webp);base64,/.test(dataUrl))
    throw Object.assign(new Error("Profile picture must be a PNG, JPG or WebP image."), { status: 400 });
  if (dataUrl.length > 5 * 1024 * 1024) throw Object.assign(new Error("Profile picture must be 3.5 MB or smaller."), { status: 413 });
  if (!isCloudinaryConfigured) {
    if (process.env.NODE_ENV === "production") throw Object.assign(new Error("Profile picture storage is not configured yet."), { status: 503 });
    return null;
  }
  const uploaded = await cloudinary.uploader.upload(dataUrl, {
    folder: process.env.CLOUDINARY_FOLDER || "lightweb-global/profiles",
    resource_type: "image", transformation: [{ width: 800, height: 800, crop: "limit" }],
  });
  return uploaded.secure_url;
}
export async function register(req, res, next) {
  try {
    const {
      fullName, email, password, accountType, phone, country, city, occupation, company,
      profilePicture, investmentType, investmentRange, sourceOfFunds, referral,
      consentTerms, consentPrivacy, consentMarketing,
    } = req.body;
    const required = [fullName,email,password,accountType,phone,country,city,occupation];
    if (!required.every(v => typeof v === "string" && v.trim()))
      return res.status(400).json({ message: "Please complete all required registration fields." });
    if (!["Investor","Community Member","Partner"].includes(accountType))
      return res.status(400).json({ message: "Please select a valid account type." });
    if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters." });
    if (consentTerms !== true || consentPrivacy !== true)
      return res.status(400).json({ message: "Please accept the Terms of Use and Privacy Policy to register." });
    const normalizedEmail = email.toLowerCase().trim();
    const exists = await pool.query("SELECT 1 FROM users WHERE email=$1", [normalizedEmail]);
    if (exists.rowCount) return res.status(409).json({ message: "An account with this email already exists." });
    const profileUrl = await uploadProfilePicture(profilePicture);
    const passwordHash = await bcrypt.hash(password, 12);
    const code = crypto.randomInt(100000, 1000000).toString();
    const codeHash = crypto.createHash("sha256").update(code).digest("hex");
    const memberId = generateMID();
    const result = await pool.query(
      `INSERT INTO users(member_id,full_name,email,password_hash,account_type,phone,country,city,occupation,company,profile_picture,investment_type,investment_range,source_of_funds,referral,consent_terms,consent_privacy,consent_marketing,verification_code_hash,verification_expires_at)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,NOW()+INTERVAL '15 minutes')
       RETURNING member_id,full_name,email`,
      [memberId,fullName.trim(),normalizedEmail,passwordHash,accountType,phone.trim(),country.trim(),city.trim(),occupation.trim(),company?.trim()||null,profileUrl,investmentType||null,investmentRange||null,sourceOfFunds||null,referral||null,true,true,consentMarketing===true,codeHash]
    );
    try {
      const delivered = await sendVerificationEmail({ email: normalizedEmail, fullName: fullName.trim(), code });
      const response = { message: "Account created. Check your email for the verification code.", memberId: result.rows[0].member_id, emailSent: delivered };
      if (!delivered && process.env.NODE_ENV !== "production") response.developmentVerificationCode = code;
      return res.status(201).json(response);
    } catch (mailError) {
      await pool.query("DELETE FROM users WHERE email=$1 AND email_verified=FALSE", [normalizedEmail]);
      throw Object.assign(new Error("We couldn't send your verification email. Please try registering again later."), { status: 503, cause: mailError });
    }
  } catch (error) {
    if (error.code === "23505") return res.status(409).json({ message: "An account with this email already exists." });
    next(error);
  }
}
export async function verifyEmail(req, res, next) {
  try {
    const { email, code } = req.body;
    if (!email || !/^\d{6}$/.test(String(code || "")))
      return res.status(400).json({ message: "Enter your email address and the 6-digit verification code." });
    const hash = crypto.createHash("sha256").update(String(code)).digest("hex");
    const r = await pool.query(
      `UPDATE users SET email_verified=TRUE,verification_code_hash=NULL,verification_expires_at=NULL,updated_at=NOW()
       WHERE email=$1 AND verification_code_hash=$2 AND verification_expires_at>NOW() RETURNING member_id`,
      [String(email).toLowerCase().trim(),hash]
    );
    if (!r.rowCount) return res.status(400).json({ message: "The verification code is invalid or expired." });
    res.json({ message: "Email verified successfully.", memberId: r.rows[0].member_id });
  } catch (e) { next(e); }
}
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
    const r = await pool.query("SELECT * FROM users WHERE email=$1", [String(email).toLowerCase().trim()]);
    const u = r.rows[0];
    if (!u || !(await bcrypt.compare(password,u.password_hash))) return res.status(401).json({ message: "Email or password is incorrect." });
    if (!u.email_verified) return res.status(403).json({ message: "Please verify your email before signing in." });
    res.json({ token: tokenFor(u), user: publicUser(u) });
  } catch (e) { next(e); }
}
export async function me(req, res, next) {
  try {
    const r = await pool.query("SELECT * FROM users WHERE id=$1", [req.auth.sub]);
    if (!r.rowCount) return res.status(404).json({ message: "Account not found." });
    res.json({ user: publicUser(r.rows[0]) });
  } catch (e) { next(e); }
}
