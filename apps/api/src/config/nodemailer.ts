import nodemailer, { Transporter } from 'nodemailer';
import { env } from './env';

let transporter: Transporter | null = null;

export const getMailer = async (): Promise<Transporter> => {
  if (transporter) return transporter;
  if (env.email.user && env.email.pass) {
    transporter = nodemailer.createTransport({
      host: env.email.host || 'smtp.gmail.com',
      port: env.email.port,
      secure: env.email.port === 465,
      auth: { user: env.email.user, pass: env.email.pass },
    });
    console.log('📧 Using configured SMTP mailer');
  } else {
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass },
    });
    console.log('📧 Ethereal test mailer');
    console.log(`   User: ${testAccount.user} | Pass: ${testAccount.pass}`);
    console.log(`   Preview: https://ethereal.email/messages`);
  }
  return transporter;
};

export const sendMail = async (opts: { to: string; subject: string; html: string }) => {
  const mailer = await getMailer();
  const info = await mailer.sendMail({ from: env.email.from, ...opts });
  const preview = nodemailer.getTestMessageUrl(info);
  if (preview) console.log(`📧 Preview URL: ${preview}`);
  return info;
};
