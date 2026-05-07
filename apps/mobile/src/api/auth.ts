import { apiClient } from './client';
import { LoginPayload, SignupPayload, VerifyEmailPayload } from '@task-tracker/shared';

export const authApi = {
  signup: async (data: SignupPayload) => {
    const res = await apiClient.post('/auth/signup', data);
    return res.data.data;
  },
  login: async (data: LoginPayload) => {
    const res = await apiClient.post('/auth/login', data);
    return res.data.data;
  },
  verifyEmail: async (data: VerifyEmailPayload) => {
    const res = await apiClient.post('/auth/verify-email', data);
    return res.data.data;
  },
  resendVerification: async (email: string) => {
    const res = await apiClient.post('/auth/resend-verification', { email });
    return res.data.data;
  },
};
