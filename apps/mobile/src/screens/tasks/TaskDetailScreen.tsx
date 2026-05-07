import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import { useCreateTaskMutation, useUpdateTaskMutation, useDeleteTaskMutation } from '../../hooks/useTasks';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Button, Input } from '../../components';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PRIORITY_COLORS, PRIORITY_LABELS } from '@task-tracker/shared';
import { TouchableOpacity } from 'react-native';

const schema = z.object({
  title: z.string().min(1, 'Title required'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
});

export const TaskDetailScreen = ({ navigation, route }: any) => {
  const isEdit = !!route.params?.task;
  const task = route.params?.task;
  const { mutateAsync: createTask } = useCreateTaskMutation();
  const { mutateAsync: updateTask } = useUpdateTaskMutation();
  const { mutateAsync: deleteTask } = useDeleteTaskMutation();

  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
      priority: task?.priority || 'medium',
    }
  });

  const priority = watch('priority');

  const onSubmit = async (data: any) => {
    if (!isEdit) {
      await createTask(data);
    } else {
      await updateTask({ id: task._id, data });
    }
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xxl }}>
        <Controller control={control} name="title" render={({ field: { onChange, value } }) => (
          <Input label="Title" placeholder="Task title" value={value} onChangeText={onChange} error={errors.title?.message as string} />
        )} />
        
        <Controller control={control} name="description" render={({ field: { onChange, value } }) => (
          <Input label="Description" placeholder="Optional details" value={value} onChangeText={onChange} multiline numberOfLines={3} style={styles.textArea} />
        )} />

        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityRow}>
          {(['low', 'medium', 'high'] as const).map(p => {
            const isSelected = priority === p;
            return (
            <TouchableOpacity
              key={p}
              style={[styles.priorityBtn, isSelected && { backgroundColor: '#000', borderColor: '#000' }]}
              onPress={() => setValue('priority', p)}
            >
              <Text style={[styles.priorityBtnText, isSelected && { color: '#fff' }]}>{PRIORITY_LABELS[p]}</Text>
            </TouchableOpacity>
            )
          })}
        </View>

        <Button title={isEdit ? "Save Changes" : "Create Task"} onPress={handleSubmit(onSubmit)} style={{ marginTop: spacing.xl }} />
        {isEdit && (
          <Button title="Delete Task" variant="outline" onPress={async () => { await deleteTask(task._id); navigation.goBack(); }} style={{ marginTop: spacing.md, borderColor: colors.danger }} textStyle={{ color: colors.danger }} />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md },
  textArea: { height: 100, textAlignVertical: 'top' },
  label: { ...typography.bodySmall, color: colors.text, marginBottom: spacing.sm, marginTop: spacing.sm },
  priorityRow: { flexDirection: 'row', gap: spacing.sm },
  priorityBtn: { flex: 1, height: 44, borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.border, justifyContent: 'center', alignItems: 'center' },
  priorityBtnText: { ...typography.bodySmall, color: colors.textMuted, fontWeight: '600' },
});
