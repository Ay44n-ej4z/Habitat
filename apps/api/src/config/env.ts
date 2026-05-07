import dotenv from 'dotenv';
dotenv.config();

const required = (key: string): string => {
  const val = process.env[key];
  if (!val) throw new Error(`Missing env var: ${key}`);
  return val;
};
const opt = (key: string, fb: string) => process.env[key] || fb;

export const env = {
  port: parseInt(opt('PORT', '3000'), 10),
  nodeEnv: opt('NODE_ENV', 'development'),
  mongoUri: required('MONGODB_URI'),
  jwt: {
    accessSecret: required('JWT_ACCESS_SECRET'),
    refreshSecret: required('JWT_REFRESH_SECRET'),
    accessExpiry: opt('JWT_ACCESS_EXPIRY', '15m'),
    refreshExpiry: opt('JWT_REFRESH_EXPIRY', '7d'),
  },
  email: {
    host: process.env.EMAIL_HOST || '',
    port: parseInt(process.env.EMAIL_PORT || '587', 10),
    user: process.env.EMAIL_USER || '',
    pass: process.env.EMAIL_PASS || '',
    from: opt('EMAIL_FROM', 'TaskTracker <noreply@tasktracker.com>'),
  },
  clientUrl: opt('CLIENT_URL', 'http://localhost:8081'),
  isDev: opt('NODE_ENV', 'development') === 'development',
};
