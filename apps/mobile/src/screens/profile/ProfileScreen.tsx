import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuthStore } from '@/store/authStore';
import { useQueueStore } from '@/store/queueStore';
import { colors, spacing, typography, borderRadius } from '@/theme';
import { Button } from '@/components';

export const ProfileScreen = () => {
  const { user, isOnline, logout } = useAuthStore();
  const queueSize = useQueueStore((s: any) => s.actions.length);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>System Status</Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Network</Text>
          <View style={[styles.badge, isOnline ? styles.badgeSuccess : styles.badgeWarning]}>
            <Text style={styles.badgeText}>{isOnline ? 'Online' : 'Offline'}</Text>
          </View>
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Pending Sync Actions</Text>
          <Text style={styles.statusValue}>{queueSize}</Text>
        </View>
      </View>

      <Button title="Log Out" variant="danger" onPress={logout} style={{ marginTop: 'auto' }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl },
  header: { alignItems: 'center', marginBottom: spacing.xxl },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md },
  avatarText: { ...typography.h1, color: '#fff' },
  name: { ...typography.h2, marginBottom: spacing.xs },
  email: { ...typography.body, color: colors.textMuted },
  section: { backgroundColor: colors.surface, borderRadius: borderRadius.lg, padding: spacing.lg },
  sectionTitle: { ...typography.h3, marginBottom: spacing.md },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm },
  statusLabel: { ...typography.body },
  statusValue: { ...typography.h3, color: colors.primary },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: borderRadius.round },
  badgeSuccess: { backgroundColor: colors.success + '20' },
  badgeWarning: { backgroundColor: colors.warning + '20' },
  badgeText: { fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', color: colors.text },
});
