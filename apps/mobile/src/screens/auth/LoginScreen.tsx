import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { colors, spacing, typography } from '@/theme';
import { Button, Input } from '@/components';
import { authApi } from '@/api/auth';
import { useAuthStore } from '@/store/authStore';
import Toast from 'react-native-toast-message';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const LoginScreen = ({ navigation }: any) => {
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s: any) => s.setAuth);
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await authApi.login(data);
      setAuth(res.user, res.tokens);
    } catch (err: any) {
      if (err.response?.status === 403) {
        // Needs verification
        Toast.show({ type: 'info', text1: 'Verification Required', text2: 'Please verify your email' });
        navigation.navigate('VerifyEmail', { email: data.email });
      } else {
        Toast.show({ type: 'error', text1: 'Login Failed', text2: err.response?.data?.message || 'Invalid credentials' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to continue tracking</Text>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input label="Email" placeholder="john@example.com" keyboardType="email-address" autoCapitalize="none" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.email?.message as string} />
            )}
          />
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input label="Password" placeholder="••••••••" secureTextEntry onBlur={onBlur} onChangeText={onChange} value={value} error={errors.password?.message as string} />
            )}
          />

          <Button title="Log In" onPress={handleSubmit(onSubmit)} isLoading={loading} style={{ marginTop: spacing.md }} />
          <Button title="Don't have an account? Sign Up" variant="ghost" onPress={() => navigation.navigate('Signup')} style={{ marginTop: spacing.sm }} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: colors.background, padding: spacing.xl },
  header: { marginTop: spacing.xxl, marginBottom: spacing.xl },
  title: { ...typography.h1, marginBottom: spacing.xs },
  subtitle: { ...typography.body, color: colors.textMuted },
  form: { flex: 1 },
});
