import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { colors, spacing, typography } from '@/theme';
import { Button, OTPInput } from '@/components';
import { authApi } from '@/api/auth';
import { useAuthStore } from '@/store/authStore';
import Toast from 'react-native-toast-message';

export const VerifyEmailScreen = ({ route, navigation }: any) => {
  const { email } = route.params;
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s: any) => s.setAuth);

  const onVerify = async () => {
    if (otp.length !== 6) return;
    setLoading(true);
    try {
      const res = await authApi.verifyEmail({ email, otp });
      setAuth(res.user, res.tokens);
    } catch (err: any) {
      Toast.show({ type: 'error', text1: 'Verification Failed', text2: err.response?.data?.message || 'Invalid OTP' });
    } finally {
      setLoading(false);
    }
  };

  const onResend = async () => {
    try {
      await authApi.resendVerification(email);
      Toast.show({ type: 'success', text1: 'OTP Sent', text2: 'Check your email again' });
    } catch (err: any) {
      Toast.show({ type: 'error', text1: 'Error', text2: err.response?.data?.message });
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Verify Email</Text>
          <Text style={styles.subtitle}>Enter the 6-digit code sent to{'\n'}<Text style={{ color: colors.primary }}>{email}</Text></Text>
        </View>

        <View style={styles.form}>
          <OTPInput value={otp} onChange={setOtp} />
          <Button title="Verify" onPress={onVerify} disabled={otp.length !== 6} isLoading={loading} style={{ marginTop: spacing.xl }} />
          <Button title="Resend Code" variant="ghost" onPress={onResend} style={{ marginTop: spacing.sm }} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl },
  header: { marginTop: spacing.xxl, marginBottom: spacing.xl, alignItems: 'center' },
  title: { ...typography.h1, marginBottom: spacing.sm },
  subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  form: { flex: 1, alignItems: 'center' },
});
