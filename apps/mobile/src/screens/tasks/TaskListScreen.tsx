import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, LayoutAnimation } from 'react-native';
import { useTasksQuery, useToggleTaskMutation } from '../../hooks/useTasks';
import { TaskCard, EmptyState } from '../../components';
import { colors, spacing } from '../../theme';

export const TaskListScreen = ({ navigation }: any) => {
  const { data, isLoading } = useTasksQuery();
  const { mutate: toggleComplete } = useToggleTaskMutation();

  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [data?.items?.length]);

  const renderItem = ({ item }: { item: any }) => (
    <TaskCard
      task={item}
      onToggle={() => toggleComplete(item._id)}
      onPress={(task) => navigation.navigate('TaskDetail', { task })}
    />
  );

  return (
    <View style={styles.container}>
      {/* List header filters could go here */}
      <FlatList
        data={data?.items || []}
        keyExtractor={t => t._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={!isLoading ? <EmptyState title="No tasks yet" description="Tap + to add a new task" /> : null}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md },
});
