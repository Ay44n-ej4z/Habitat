import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { colors, spacing, borderRadius } from '../theme';
import { useNetInfo } from '@react-native-community/netinfo';

export const OfflineBanner = () => {
  const { isOnline, setOnline } = useAuthStore();
  const netInfo = useNetInfo();
  const translateY = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    // Treat null/unknown as online initially, only show banner when explicitly false
    const isCurrentlyOnline = netInfo.isConnected ?? true;
    if (isCurrentlyOnline !== isOnline) {
      setOnline(isCurrentlyOnline);
    }
  }, [netInfo.isConnected, isOnline, setOnline]);

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: isOnline ? -100 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isOnline]);

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
      <Text style={styles.text}>You are offline. Changes will sync later.</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50, // Safe area approx
    left: spacing.md,
    right: spacing.md,
    backgroundColor: colors.warning,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    zIndex: 1000,
    elevation: 5,
  },
  text: {
    color: '#000',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 14,
  },
});
