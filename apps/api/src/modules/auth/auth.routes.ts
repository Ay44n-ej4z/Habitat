import { Router } from 'express';
import { signup, verifyEmail, login, refreshToken, resendVerification, logout, getMe } from './auth.controller';
import { authenticate } from '../../middleware/auth';

const router = Router();
router.post('/signup', signup);
router.post('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/resend-verification', resendVerification);
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, getMe);
export default router;
