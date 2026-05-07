import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { signupService, verifyEmailService, loginService, refreshTokenService, resendVerificationService, logoutService } from './auth.service';
import { UserModel } from '../../models/User';
import { AuthRequest } from '../../middleware/auth';

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password } = z.object({ name: z.string().min(2).max(100), email: z.string().email(), password: z.string().min(8) }).parse(req.body);
    res.status(201).json({ success: true, data: await signupService(name, email, password) });
  } catch (e) { next(e); }
};

export const verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, otp } = z.object({ email: z.string().email(), otp: z.string().length(6) }).parse(req.body);
    res.status(200).json({ success: true, data: await verifyEmailService(email, otp) });
  } catch (e) { next(e); }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = z.object({ email: z.string().email(), password: z.string().min(1) }).parse(req.body);
    res.status(200).json({ success: true, data: await loginService(email, password) });
  } catch (e) { next(e); }
};

export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken: token } = req.body;
    if (!token) { res.status(400).json({ success: false, message: 'Refresh token required' }); return; }
    res.status(200).json({ success: true, data: await refreshTokenService(token) });
  } catch (e) { next(e); }
};

export const resendVerification = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = z.object({ email: z.string().email() }).parse(req.body);
    res.status(200).json({ success: true, data: await resendVerificationService(email) });
  } catch (e) { next(e); }
};

export const logout = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await logoutService(req.user!.userId);
    res.status(200).json({ success: true, data: { message: 'Logged out' } });
  } catch (e) { next(e); }
};

export const getMe = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await UserModel.findById(req.user!.userId);
    if (!user) { res.status(404).json({ success: false, message: 'User not found' }); return; }
    res.status(200).json({ success: true, data: { _id: user._id, name: user.name, email: user.email, isVerified: user.isVerified, createdAt: user.createdAt, updatedAt: user.updatedAt } });
  } catch (e) { next(e); }
};
