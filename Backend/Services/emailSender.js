import nodemailer from "nodemailer";

let transporter;
const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

function getTransporter() {
  const password = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !password) return null;

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: process.env.SMTP_USER, pass: password },
    });
  }

  return transporter;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function emailProvider() {
  return String(process.env.EMAIL_PROVIDER || "smtp").trim().toLowerCase();
}

async function sendWithEmailJs({ to, subject, templateParams }) {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;
  const configured = [serviceId, templateId, publicKey, privateKey].every(
    (value) => typeof value === "string" && value.trim(),
  );

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("EmailJS is selected, but its server credentials are not fully configured.");
    }
    console.warn(`[LOCAL DEVELOPMENT] EmailJS is not configured; email not sent to ${to}: ${subject}`);
    return false;
  }

  const response = await fetch(EMAILJS_SEND_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: {
        to_email: to,
        subject,
        from_name: process.env.EMAIL_FROM_NAME || "Lightweb Global",
        ...templateParams,
      },
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    // Do not include provider response bodies because they may contain recipient data.
    throw new Error(`EmailJS rejected the email request (HTTP ${response.status}).`);
  }

  return true;
}

async function sendMail({ to, subject, text, html, templateParams }) {
  const provider = emailProvider();

  if (provider === "emailjs") {
    return sendWithEmailJs({ to, subject, templateParams });
  }

  if (provider !== "smtp") {
    throw new Error(`Unsupported EMAIL_PROVIDER: ${provider}. Use "smtp" or "emailjs".`);
  }

  const mailer = getTransporter();
  if (!mailer) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SMTP email delivery is not configured.");
    }
    console.warn(`[LOCAL DEVELOPMENT] Email not sent to ${to}: ${subject}`);
    return false;
  }

  await mailer.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to,
    subject,
    text,
    html,
  });
  return true;
}

export async function sendVerificationEmail({ email, fullName, code }) {
  const safeName = escapeHtml(fullName);
  return sendMail({
    to: email,
    subject: "Verify your Lightweb Global account",
    text: `Hello ${fullName}, your Lightweb Global verification code is ${code}. It expires in 15 minutes.`,
    html: `<p>Hello ${safeName},</p><p>Your Lightweb Global verification code is:</p><h2>${code}</h2><p>This code expires in 15 minutes.</p>`,
    templateParams: {
      full_name: fullName,
      message_intro: "Use this code to verify your Lightweb Global account.",
      verification_code: code,
      message_expiry: "This code expires in 15 minutes.",
      message_footer: "If you did not create this account, you can ignore this email.",
    },
  });
}

export async function sendAdminOtpEmail({ email, fullName, code }) {
  const safeName = escapeHtml(fullName);
  return sendMail({
    to: email,
    subject: "Lightweb Global administrator sign-in code",
    text: `Hello ${fullName}, your administrator sign-in code is ${code}. It expires in 10 minutes.`,
    html: `<p>Hello ${safeName},</p><p>Your administrator sign-in code is:</p><h2>${code}</h2><p>This code expires in 10 minutes. If you did not request it, secure your account immediately.</p>`,
    templateParams: {
      full_name: fullName,
      message_intro: "Use this code to complete your Lightweb Global administrator sign-in.",
      verification_code: code,
      message_expiry: "This code expires in 10 minutes.",
      message_footer: "If you did not request this code, secure your account immediately.",
    },
  });
}

export async function sendStaffVerificationEmail({ email, fullName, code }) {
  const safeName = escapeHtml(fullName);
  return sendMail({
    to: email,
    subject: "Verify your Lightweb Global staff email",
    text: `Hello ${fullName}, your Lightweb Global staff email verification code is ${code}. It expires in 15 minutes.`,
    html: `<p>Hello ${safeName},</p><p>Your staff email verification code is:</p><h2>${code}</h2><p>This code expires in 15 minutes.</p>`,
    templateParams: {
      full_name: fullName,
      message_intro: "Use this code to verify your Lightweb Global staff email address.",
      verification_code: code,
      message_expiry: "This code expires in 15 minutes.",
      message_footer: "An Admin must approve your staff account after email verification.",
    },
  });
}

export async function sendPasswordResetEmail({ email, fullName, code }) {
  const safeName = escapeHtml(fullName);
  return sendMail({
    to: email,
    subject: "Reset your Lightweb Global password",
    text: `Hello ${fullName}, your password reset code is ${code}. It expires in 15 minutes. If you did not request this, ignore this email.`,
    html: `<p>Hello ${safeName},</p><p>Your password reset code is:</p><h2>${code}</h2><p>It expires in 15 minutes. If you did not request this, ignore this email.</p>`,
    templateParams: {
      full_name: fullName,
      message_intro: "Use this code to reset your Lightweb Global password.",
      verification_code: code,
      message_expiry: "This code expires in 15 minutes.",
      message_footer: "If you did not request a password reset, ignore this email.",
    },
  });
}
