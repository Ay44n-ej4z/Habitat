import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task, PRIORITY_COLORS, PRIORITY_LABELS } from '@task-tracker/shared';
import { colors, spacing, borderRadius, typography, shadows } from '../theme';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onPress: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(task)} activeOpacity={0.7}>
      <TouchableOpacity
        style={[styles.checkbox, task.isCompleted && styles.checkboxCompleted]}
        onPress={() => onToggle(task._id)}
        activeOpacity={0.8}
      >
        {task.isCompleted && <Text style={styles.checkIcon}>✓</Text>}
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Text style={[styles.title, task.isCompleted && styles.titleCompleted]} numberOfLines={1}>
          {task.title}
        </Text>
        {task.description ? (
          <Text style={styles.description} numberOfLines={2}>{task.description}</Text>
        ) : null}
      </View>

      <View style={[styles.priorityBadge, { backgroundColor: '#222' }]}>
        <Text style={[styles.priorityText, { color: '#FFF' }]}>
          {PRIORITY_LABELS[task.priority]}
        </Text>
      </View>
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
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: colors.textOnSurface,
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: colors.textOnSurface,
  },
  checkIcon: {
    color: '#000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    marginRight: spacing.sm,
  },
  title: {
    ...typography.h3,
    fontSize: 16,
    color: colors.textOnSurface,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  description: {
    ...typography.bodySmall,
    color: '#AAA',
    marginTop: 2,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
