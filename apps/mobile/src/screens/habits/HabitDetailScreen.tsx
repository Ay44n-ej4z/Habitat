import React from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { habitsApi } from '../../api/habits';
import { useCreateHabitMutation } from '../../hooks/useHabits';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Button, Input } from '../../components';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  title: z.string().min(1, 'Title required'),
  description: z.string().optional(),
  frequency: z.enum(['daily', 'weekly']).default('daily'),
});

export const HabitDetailScreen = ({ route, navigation }: any) => {
  const habit = route.params?.habit;
  const isEdit = !!habit;

  const { mutateAsync: createHabit } = useCreateHabitMutation();

  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: habit?.title || '',
      description: habit?.description || '',
      frequency: habit?.frequency || 'daily',
    }
  });

  const frequency = watch('frequency');

  const { data: stats, isLoading } = useQuery({
    queryKey: ['habits', habit?._id, 'stats'],
    queryFn: () => habitsApi.getStats(habit._id),
    enabled: isEdit,
  });

  const onSubmit = async (data: any) => {
    if (!isEdit) {
      await createHabit(data);
    } else {
      // update
    }
    navigation.goBack();
  };

  if (!isEdit) {
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xxl }}>
          <Controller control={control} name="title" render={({ field: { onChange, value } }) => (
            <Input label="Title" placeholder="Habit title (e.g. Read 10 pages)" value={value} onChangeText={onChange} error={errors.title?.message as string} />
          )} />

          <Controller control={control} name="description" render={({ field: { onChange, value } }) => (
            <Input label="Description" placeholder="Why do you want to build this habit?" value={value} onChangeText={onChange} multiline numberOfLines={3} style={styles.textArea} />
          )} />

          <Text style={styles.label}>Frequency</Text>
          <View style={styles.frequencyRow}>
            {(['daily', 'weekly'] as const).map(f => (
              <TouchableOpacity
                key={f}
                style={[styles.freqBtn, frequency === f && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                onPress={() => setValue('frequency', f)}
              >
                <Text style={[styles.freqBtnText, frequency === f && { color: '#fff' }]}>{f.charAt(0).toUpperCase() + f.slice(1)}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Button title="Create Habit" onPress={handleSubmit(onSubmit)} style={{ marginTop: spacing.xl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{habit.title}</Text>
        <Text style={styles.frequency}>{habit.frequency}</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{habit.currentStreak}</Text>
          <Text style={styles.statLabel}>Current Streak</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats?.longestStreak || habit.longestStreak}</Text>
          <Text style={styles.statLabel}>Best Streak</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats?.totalCompletions || habit.completions?.length || 0}</Text>
          <Text style={styles.statLabel}>Total Checks</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats?.completionRate || 0}%</Text>
          <Text style={styles.statLabel}>30d Rate</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md },
  header: { marginBottom: spacing.xl },
  title: { ...typography.h1 },
  frequency: { ...typography.body, color: colors.primary, textTransform: 'capitalize', marginTop: spacing.xs },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  statBox: { width: '47%', backgroundColor: colors.surface, padding: spacing.lg, borderRadius: borderRadius.lg, alignItems: 'center', ...shadows.small },
  statValue: { ...typography.h1, color: colors.textOnSurface, marginBottom: spacing.xs },
  statLabel: { ...typography.caption, color: '#AAA', textTransform: 'uppercase', fontWeight: 'bold' },
  textArea: { height: 100, textAlignVertical: 'top' },
  label: { ...typography.bodySmall, color: colors.text, marginBottom: spacing.sm, marginTop: spacing.sm },
  frequencyRow: { flexDirection: 'row', gap: spacing.sm },
  freqBtn: { flex: 1, height: 44, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, justifyContent: 'center', alignItems: 'center' },
  freqBtnText: { ...typography.bodySmall, color: colors.textMuted, fontWeight: '600', textTransform: 'capitalize' },
});
