import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { colors } from '../theme';

// Auth Screens
import { LandingScreen } from '../screens/auth/LandingScreen';
import { SignupScreen } from '../screens/auth/SignupScreen';
import { VerifyEmailScreen } from '../screens/auth/VerifyEmailScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';

// App Screens
import { TaskListScreen } from '../screens/tasks/TaskListScreen';
import { TaskDetailScreen } from '../screens/tasks/TaskDetailScreen';
import { HabitListScreen } from '../screens/habits/HabitListScreen';
import { HabitDetailScreen } from '../screens/habits/HabitDetailScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';

const AuthStack = createNativeStackNavigator();
const AppTabs = createBottomTabNavigator();
const TaskStack = createNativeStackNavigator();
const HabitStack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: colors.background }, // Milk white header
  headerTintColor: colors.text,
  contentStyle: { backgroundColor: colors.background },
  headerShadowVisible: false, // Flat header look
  animation: 'slide_from_right' as const, // Smooth navigation transition
};

const TaskNavigator = () => (
  <TaskStack.Navigator screenOptions={screenOptions}>
    <TaskStack.Screen
      name="TaskList"
      component={TaskListScreen}
      options={({ navigation }: any) => ({
        title: 'Tasks',
        headerRight: () => (
          <TouchableOpacity onPress={() => navigation.navigate('TaskDetail', { task: null })}>
            <Text style={{ fontSize: 16, color: colors.text, fontWeight: '600' }}>Add Task</Text>
          </TouchableOpacity>
        )
      })}
    />
    <TaskStack.Screen name="TaskDetail" component={TaskDetailScreen} options={({ route }: any) => ({ title: route.params?.task ? 'Edit Task' : 'New Task' })} />
  </TaskStack.Navigator>
);

const HabitNavigator = () => (
  <HabitStack.Navigator screenOptions={screenOptions}>
    <HabitStack.Screen
      name="HabitList"
      component={HabitListScreen}
      options={({ navigation }: any) => ({
        title: 'Habits',
        headerRight: () => (
          <TouchableOpacity onPress={() => navigation.navigate('HabitDetail', { habit: null })}>
            <Text style={{ fontSize: 16, color: colors.text, fontWeight: '600' }}>Add Habit</Text>
          </TouchableOpacity>
        )
      })}
    />
    <HabitStack.Screen name="HabitDetail" component={HabitDetailScreen} options={({ route }: any) => ({ title: route.params?.habit ? 'Habit Stats' : 'New Habit' })} />
  </HabitStack.Navigator>
);

const AppNavigator = () => (
  <AppTabs.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border },
      tabBarActiveTintColor: colors.text,
      tabBarInactiveTintColor: colors.textMuted,
    }}
  >
    <AppTabs.Screen name="TasksTab" component={TaskNavigator} options={{ tabBarLabel: 'Tasks', tabBarIcon: () => <Text style={{ fontSize: 20 }}>📋</Text> }} />
    <AppTabs.Screen name="HabitsTab" component={HabitNavigator} options={{ tabBarLabel: 'Habits', tabBarIcon: () => <Text style={{ fontSize: 20 }}>🔥</Text> }} />
    <AppTabs.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Profile', tabBarIcon: () => <Text style={{ fontSize: 20 }}>👤</Text>, headerShown: true, headerTitle: 'Profile', ...screenOptions }} />
  </AppTabs.Navigator>
);

const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ ...screenOptions, headerShown: false }}>
    <AuthStack.Screen name="Landing" component={LandingScreen} />
    <AuthStack.Screen name="Signup" component={SignupScreen} />
    <AuthStack.Screen name="VerifyEmail" component={VerifyEmailScreen} />
    <AuthStack.Screen name="Login" component={LoginScreen} />
  </AuthStack.Navigator>
);

export const RootNavigator = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

import { Text, TouchableOpacity } from 'react-native';
