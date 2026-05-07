import bcrypt from 'bcryptjs';
import { UserModel } from '../../models/User';
import { generateAccessToken, generateRefreshToken, generateOTP, getOTPExpiry, verifyRefreshToken } from '../../utils/token';
import { sendVerificationEmail } from '../../utils/email';
import { createError } from '../../middleware/errorHandler';

const MAX_OTP_ATTEMPTS = 5;

export const signupService = async (name: string, email: string, password: string) => {
  const existing = await UserModel.findOne({ email });
  if (existing?.isVerified) throw createError('Email already registered', 409);
  const passwordHash = await bcrypt.hash(password, 12);
  const otp = generateOTP();
  const otpExpiry = getOTPExpiry();
  if (existing && !existing.isVerified) {
    await UserModel.updateOne({ email }, { name, passwordHash, verificationOTP: otp, otpExpiry, otpAttempts: 0 });
  } else {
    await UserModel.create({ name, email, passwordHash, verificationOTP: otp, otpExpiry });
  }
  await sendVerificationEmail(email, name, otp);
  return { message: 'Verification email sent. Check your inbox.' };
};

export const verifyEmailService = async (email: string, otp: string) => {
  const user = await UserModel.findOne({ email }).select('+verificationOTP +otpExpiry +otpAttempts');
  if (!user) throw createError('User not found', 404);
  if (user.isVerified) throw createError('Email already verified', 409);
  if (user.otpAttempts >= MAX_OTP_ATTEMPTS) throw createError('Too many attempts. Request a new OTP.', 429);
  if (!user.verificationOTP || !user.otpExpiry) throw createError('No pending OTP. Request a new one.', 400);
  if (new Date() > user.otpExpiry) throw createError('OTP expired. Request a new one.', 410);
  if (user.verificationOTP !== otp) {
    await UserModel.updateOne({ _id: user._id }, { $inc: { otpAttempts: 1 } });
    throw createError(`Invalid OTP. ${MAX_OTP_ATTEMPTS - user.otpAttempts - 1} attempts left.`, 400);
  }
  const accessToken = generateAccessToken({ userId: user._id.toString(), email: user.email });
  const refreshToken = generateRefreshToken({ userId: user._id.toString(), email: user.email });
  user.isVerified = true;
  user.verificationOTP = undefined;
  user.otpExpiry = undefined;
  user.otpAttempts = 0;
  user.refreshToken = refreshToken;
  await user.save();
  return { user: { _id: user._id, name: user.name, email: user.email, isVerified: true, createdAt: user.createdAt, updatedAt: user.updatedAt }, tokens: { accessToken, refreshToken } };
};

export const loginService = async (email: string, password: string) => {
  const user = await UserModel.findOne({ email }).select('+passwordHash +refreshToken');
  if (!user) throw createError('Invalid email or password', 401);
  if (!user.isVerified) throw createError('Please verify your email before logging in', 403);
  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw createError('Invalid email or password', 401);
  const accessToken = generateAccessToken({ userId: user._id.toString(), email: user.email });
  const refreshToken = generateRefreshToken({ userId: user._id.toString(), email: user.email });
  user.refreshToken = refreshToken;
  await user.save();
  return { user: { _id: user._id, name: user.name, email: user.email, isVerified: user.isVerified, createdAt: user.createdAt, updatedAt: user.updatedAt }, tokens: { accessToken, refreshToken } };
};

export const refreshTokenService = async (token: string) => {
  let payload;
  try { payload = verifyRefreshToken(token); } catch { throw createError('Invalid refresh token', 401); }
  const user = await UserModel.findById(payload.userId).select('+refreshToken');
  if (!user || user.refreshToken !== token) throw createError('Refresh token mismatch', 401);
  return { accessToken: generateAccessToken({ userId: user._id.toString(), email: user.email }) };
};

export const resendVerificationService = async (email: string) => {
  const user = await UserModel.findOne({ email });
  if (!user) throw createError('User not found', 404);
  if (user.isVerified) throw createError('Email already verified', 409);
  const otp = generateOTP();
  await UserModel.updateOne({ _id: user._id }, { verificationOTP: otp, otpExpiry: getOTPExpiry(), otpAttempts: 0 });
  await sendVerificationEmail(email, user.name, otp);
  return { message: 'New OTP sent.' };
};

export const logoutService = async (userId: string) => {
  await UserModel.findByIdAndUpdate(userId, { $unset: { refreshToken: '' } });
};
