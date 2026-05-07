import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  isLoading?: boolean;
  disabled?: boolean;
  style?: any;
  textStyle?: any;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary': 
      case 'outline': return [styles.secondary, disabled && styles.disabledSecondary];
      case 'danger': return [styles.danger, disabled && styles.disabledDanger];
      case 'ghost': return [styles.ghost, disabled && styles.disabledGhost];
      default: return [styles.primary, disabled && styles.disabled];
    }
  };

  const getVariantTextStyles = () => {
    switch (variant) {
      case 'secondary': 
      case 'outline': return styles.textSecondary;
      case 'ghost': return styles.textGhost;
      default: return styles.text;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.base, ...getVariantStyles(), style]}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'primary' || variant === 'danger' ? '#fff' : colors.primary} />
      ) : (
        <Text style={[typography.button, getVariantTextStyles(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    width: '100%',
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0' },
  danger: { backgroundColor: '#FF4444' },
  ghost: { backgroundColor: 'transparent' },
  disabled: { backgroundColor: colors.primaryDark, opacity: 0.6 },
  disabledSecondary: { opacity: 0.5 },
  disabledDanger: { opacity: 0.5 },
  disabledGhost: { opacity: 0.5 },
  text: { color: '#FFFFFF' },
  textSecondary: { color: '#000000' },
  textGhost: { color: '#000000' },
});
