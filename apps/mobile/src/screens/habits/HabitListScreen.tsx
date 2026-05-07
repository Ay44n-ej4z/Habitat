import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useHabitsQuery, useHabitCheckInMutation } from '../../hooks/useHabits';
import { HabitCard, EmptyState } from '../../components';
import { colors, spacing } from '../../theme';

export const HabitListScreen = ({ navigation }: any) => {
  const { data, isLoading } = useHabitsQuery();
  const { mutate: checkIn } = useHabitCheckInMutation();

  const renderItem = ({ item }: { item: any }) => (
    <HabitCard
      habit={item}
      onCheckIn={() => checkIn(item._id)}
      onPress={(habit) => navigation.navigate('HabitDetail', { habit })}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data || []}
        keyExtractor={h => h._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={!isLoading ? <EmptyState title="No habits yet" description="Tap + to build a new habit" icon="🔥" /> : null}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md },
});
