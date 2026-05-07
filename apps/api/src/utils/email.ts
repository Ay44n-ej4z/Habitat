import { sendMail } from '../config/nodemailer';

export const sendVerificationEmail = async (to: string, name: string, otp: string) => {
  const html = `
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
<style>
  body{font-family:-apple-system,sans-serif;background:#0F0F1A;color:#E2E8F0;margin:0;padding:20px}
  .c{max-width:480px;margin:40px auto;background:#1A1A2E;border-radius:16px;overflow:hidden}
  .h{background:linear-gradient(135deg,#6C63FF,#4ECDC4);padding:32px;text-align:center}
  .h h1{margin:0;font-size:24px;color:#fff}
  .b{padding:32px}
  .otp{font-size:42px;font-weight:800;letter-spacing:12px;color:#6C63FF;font-family:monospace;text-align:center;padding:24px;background:#0F0F1A;border-radius:12px;margin:24px 0}
  .note{color:#94A3B8;font-size:13px;text-align:center}
  .f{padding:16px 32px;color:#475569;font-size:12px;text-align:center}
</style>
</head><body>
<div class="c">
  <div class="h"><h1>✅ TaskTracker</h1></div>
  <div class="b">
    <p>Hi <strong>${name}</strong>,</p>
    <p>Use this OTP to verify your email:</p>
    <div class="otp">${otp}</div>
    <p class="note">Expires in 15 minutes. Don't share this with anyone.</p>
  </div>
  <div class="f">© ${new Date().getFullYear()} TaskTracker</div>
</div>
</body></html>`;
  await sendMail({ to, subject: 'Verify your TaskTracker account', html });
};
