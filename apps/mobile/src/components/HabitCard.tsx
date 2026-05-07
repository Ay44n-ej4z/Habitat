import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Habit } from '@task-tracker/shared';
import { colors, spacing, borderRadius, typography, shadows } from '../theme';

interface HabitCardProps {
  habit: Habit;
  onCheckIn: (id: string) => void;
  onPress: (habit: Habit) => void;
}

const isSameDay = (d1: Date, d2: Date) =>
  d1.getFullYear() === d2.getFullYear() &&
  d1.getMonth() === d2.getMonth() &&
  d1.getDate() === d2.getDate();

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onCheckIn, onPress }) => {
  const today = new Date();
  const lastCompleted = habit.lastCompletedDate ? new Date(habit.lastCompletedDate) : null;
  const isCompletedToday = lastCompleted ? isSameDay(lastCompleted, today) : false;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(habit)} activeOpacity={0.7}>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{habit.title}</Text>
        <Text style={styles.frequency}>{habit.frequency === 'daily' ? 'Daily' : 'Weekly'}</Text>
      </View>

      <View style={styles.streakContainer}>
        <Text style={styles.streakIcon}>🔥</Text>
        <Text style={styles.streakText}>{habit.currentStreak}</Text>
      </View>

      <TouchableOpacity
        style={[styles.checkInBtn, isCompletedToday && styles.checkInBtnCompleted]}
        onPress={() => !isCompletedToday && onCheckIn(habit._id)}
        disabled={isCompletedToday}
        activeOpacity={0.8}
      >
        <Text style={[styles.checkInText, isCompletedToday && styles.checkInTextCompleted]}>
          {isCompletedToday ? 'Done' : 'Check In'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.h3,
    fontSize: 16,
    color: colors.textOnSurface,
  },
  frequency: {
    ...typography.caption,
    color: '#AAA',
    textTransform: 'capitalize',
    marginTop: 2,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceHighlight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
  },
  streakIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  streakText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  checkInBtn: {
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    borderColor: colors.textOnSurface,
  },
  checkInBtnCompleted: {
    backgroundColor: colors.textOnSurface,
    borderColor: colors.textOnSurface,
  },
  checkInText: {
    color: colors.textOnSurface,
    fontWeight: '600',
    fontSize: 14,
  },
  checkInTextCompleted: {
    color: '#000',
  },
});
