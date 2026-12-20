const nodemailer = require('nodemailer');

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  return transporter;
};

const isEmailConfigured = () => {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
};

const buildOtpEmailHtml = ({ title, subtitle, otp, expiresMinutes = 10, note }) => {
  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; background:#0f172a; padding:32px; color:#e2e8f0;">
      <div style="max-width:520px; margin:0 auto; background:#1e293b; border-radius:16px; padding:32px; border:1px solid #334155;">
        <div style="text-align:center; margin-bottom:24px;">
          <h1 style="margin:0; font-size:24px; color:#60a5fa;">Spell Computers</h1>
          <p style="margin:4px 0 0; font-size:12px; letter-spacing:2px; color:#94a3b8;">BILIMORA</p>
        </div>
        <h2 style="margin:0 0 8px; font-size:20px; color:#ffffff;">${title}</h2>
        <p style="margin:0 0 24px; color:#cbd5e1; line-height:1.5;">${subtitle}</p>
        <div style="background:#0f172a; border:1px dashed #60a5fa; border-radius:12px; padding:20px; text-align:center; margin-bottom:24px;">
          <div style="font-size:12px; text-transform:uppercase; letter-spacing:2px; color:#94a3b8; margin-bottom:8px;">Your One-Time Password</div>
          <div style="font-size:36px; font-weight:700; letter-spacing:10px; color:#ffffff;">${otp}</div>
        </div>
        <p style="margin:0 0 12px; font-size:14px; color:#94a3b8;">This code will expire in <strong style="color:#ffffff;">${expiresMinutes} minutes</strong>.</p>
        <p style="margin:0; font-size:13px; color:#64748b;">${note}</p>
      </div>
    </div>
  `;
};

const sendOtpEmail = async ({ to, otp, purpose }) => {
  const isSignup = purpose === 'signup';
  const subject = isSignup
    ? 'Verify your email - Spell Computers'
    : 'Password Reset OTP - Spell Computers';

  const html = buildOtpEmailHtml({
    title: isSignup ? 'Verify Your Email Address' : 'Reset Your Password',
    subtitle: isSignup
      ? 'Thank you for signing up with Spell Computers Bilimora. Enter the code below to verify your email and complete your registration.'
      : 'We received a request to reset your Spell Computers account password. Enter the code below to choose a new password.',
    otp,
    expiresMinutes: 10,
    note: 'If you did not request this code, you can safely ignore this email.'
  });

  const mailer = getTransporter();
  if (!mailer) {
    console.warn(`[EMAIL NOT CONFIGURED] OTP for ${to} (${purpose}): ${otp}`);
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  await mailer.sendMail({
    from: `"Spell Computers Bilimora" <${process.env.SMTP_USER}>`,
    to,
    subject,
    text: `Your Spell Computers verification code is: ${otp}. It expires in 10 minutes.`,
    html
  });

  return { sent: true };
};

module.exports = {
  isEmailConfigured,
  sendOtpEmail
};
