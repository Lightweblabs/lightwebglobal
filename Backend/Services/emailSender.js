import nodemailer from "nodemailer";
let transporter;
function getTransporter() {
  const password = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !password) return null;
  if (!transporter) transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: password },
  });
  return transporter;
}
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
async function sendMail({to, subject, text, html}) {
  const mailer = getTransporter();
  if (!mailer) {
    if (process.env.NODE_ENV === "production") throw new Error("Email delivery is not configured.");
    console.warn(`[LOCAL DEVELOPMENT] Email not sent to ${to}: ${subject}`);
    return false;
  }
  await mailer.sendMail({ from: process.env.EMAIL_FROM || process.env.SMTP_USER, to, subject, text, html });
  return true;
}
export async function sendVerificationEmail({ email, fullName, code }) {
  return sendMail({ to: email, subject: "Verify your Lightweb Global account", text: `Hello ${fullName}, your Lightweb Global verification code is ${code}. It expires in 15 minutes.`, html: `<p>Hello ${escapeHtml(fullName)},</p><p>Your Lightweb Global verification code is:</p><h2>${code}</h2><p>This code expires in 15 minutes.</p>` });
}
export async function sendAdminOtpEmail({email, fullName, code}) {
  return sendMail({ to: email, subject: "Lightweb Global administrator sign-in code", text: `Hello ${fullName}, your administrator sign-in code is ${code}. It expires in 10 minutes.`, html: `<p>Hello ${escapeHtml(fullName)},</p><p>Your administrator sign-in code is:</p><h2>${code}</h2><p>This code expires in 10 minutes. If you did not request it, secure your account immediately.</p>` });
}
export async function sendStaffVerificationEmail({email, fullName, code}) {
  return sendMail({ to: email, subject: "Verify your Lightweb Global staff email", text: `Hello ${fullName}, your staff email verification code is ${code}. It expires in 15 minutes.`, html: `<p>Hello ${escapeHtml(fullName)},</p><p>Your staff email verification code is:</p><h2>${code}</h2><p>This code expires in 15 minutes.</p>` });
}

export async function sendPasswordResetEmail({email, fullName, code}) {
  return sendMail({to:email, subject:"Reset your Lightweb Global password",
    text:`Hello ${fullName}, your password reset code is ${code}. It expires in 15 minutes. If you did not request this, ignore this email.`,
    html:`<p>Hello ${escapeHtml(fullName)},</p><p>Your password reset code is:</p><h2>${code}</h2><p>It expires in 15 minutes. If you did not request this, ignore this email.</p>`});
}
