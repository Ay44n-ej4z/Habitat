import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Keyboard } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
}

export const OTPInput: React.FC<OTPInputProps> = ({ length = 6, value, onChange }) => {
  const inputs = React.useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newOTP = value.split('');
    newOTP[index] = text;
    const nextVal = newOTP.join('');
    onChange(nextVal);

    if (text && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
    if (nextVal.length === length) {
      Keyboard.dismiss();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {Array(length).fill(0).map((_, i) => (
        <TextInput
          key={i}
          ref={(ref) => (inputs.current[i] = ref)}
          style={[styles.box, value[i] ? styles.boxActive : null]}
          keyboardType="number-pad"
          maxLength={1}
          value={value[i] || ''}
          onChangeText={(text) => handleChange(text, i)}
          onKeyPress={(e) => handleKeyPress(e, i)}
          selectTextOnFocus
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: spacing.md,
  },
  box: {
    width: 45,
    height: 55,
    backgroundColor: colors.surfaceHighlight,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.border,
    ...typography.h2,
    textAlign: 'center',
  },
  boxActive: {
    borderColor: colors.primary,
  },
});
