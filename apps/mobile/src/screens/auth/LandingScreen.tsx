import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const LandingScreen = ({ navigation }: { navigation: NativeStackNavigationProp<any> }) => {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>✅</Text>
        </View>
        <Text style={styles.title}>TaskTracker</Text>
        <Text style={styles.subtitle}>
          Master your time. Build powerful habits. Sync offline instantly.
        </Text>
      </View>

      <View style={styles.actions}>
        <Button 
          title="Get Started" 
          onPress={() => navigation.navigate('Signup')} 
          style={styles.btn}
        />
        <Button 
          title="Log In" 
          variant="secondary" 
          onPress={() => navigation.navigate('Login')} 
          style={styles.btn}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    backgroundColor: colors.surfaceHighlight,
    borderRadius: borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    ...typography.h1,
    fontSize: 40,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: '80%',
  },
  actions: {
    paddingBottom: spacing.xxl,
  },
  btn: {
    marginBottom: spacing.md,
  },
});
