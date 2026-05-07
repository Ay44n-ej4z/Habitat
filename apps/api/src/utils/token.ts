import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export interface TokenPayload { userId: string; email: string; }

export const generateAccessToken = (p: TokenPayload) =>
  jwt.sign(p, env.jwt.accessSecret, { expiresIn: env.jwt.accessExpiry as any });

export const generateRefreshToken = (p: TokenPayload) =>
  jwt.sign(p, env.jwt.refreshSecret, { expiresIn: env.jwt.refreshExpiry as any });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.jwt.accessSecret) as TokenPayload;

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, env.jwt.refreshSecret) as TokenPayload;

export const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

export const getOTPExpiry = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() + 15);
  return d;
};
