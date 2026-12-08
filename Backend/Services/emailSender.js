import nodemailer from "nodemailer";
let transporter;
function getTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) return null;
  if (!transporter) transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });
  return transporter;
}
export async function sendVerificationEmail({ email, fullName, code }) {
  const mailer = getTransporter();
  if (!mailer) {
    if (process.env.NODE_ENV === "production") throw new Error("Email delivery is not configured.");
    console.warn(`[LOCAL DEVELOPMENT] Verification code for ${email}: ${code}`);
    return false;
  }
  await mailer.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: email,
    subject: "Verify your Lightweb Global account",
    text: `Hello ${fullName}, your Lightweb Global verification code is ${code}. It expires in 15 minutes.`,
    html: `<p>Hello ${escapeHtml(fullName)},</p><p>Your Lightweb Global verification code is:</p><h2>${code}</h2><p>This code expires in 15 minutes. If you did not create this account, you can ignore this email.</p>`,
  });
  return true;
}
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
