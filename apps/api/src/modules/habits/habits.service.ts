import { HabitModel } from '../../models/Habit';
import { createError } from '../../middleware/errorHandler';

const isSameDay = (d1: Date, d2: Date) =>
  d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();

const dayDiff = (d1: Date, d2: Date) => {
  const u1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const u2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
  return Math.floor((u2 - u1) / 86400000);
};

export const getHabitsService = async (userId: string) =>
  HabitModel.find({ userId }).sort({ createdAt: -1 }).lean();

export const createHabitService = async (userId: string, data: any) =>
  (await HabitModel.create({ userId, ...data })).toObject();

export const updateHabitService = async (userId: string, habitId: string, data: any) => {
  const habit = await HabitModel.findOneAndUpdate({ _id: habitId, userId }, data, { new: true });
  if (!habit) throw createError('Habit not found', 404);
  return habit.toObject();
};

export const deleteHabitService = async (userId: string, habitId: string) => {
  const habit = await HabitModel.findOneAndDelete({ _id: habitId, userId });
  if (!habit) throw createError('Habit not found', 404);
  return { message: 'Habit deleted' };
};

export const habitCheckInService = async (userId: string, habitId: string) => {
  const habit = await HabitModel.findOne({ _id: habitId, userId });
  if (!habit) throw createError('Habit not found', 404);
  const today = new Date();
  if (habit.lastCompletedDate && isSameDay(habit.lastCompletedDate, today))
    throw createError('Already checked in today', 409);
  if (habit.lastCompletedDate) {
    const diff = dayDiff(habit.lastCompletedDate, today);
    habit.currentStreak = diff === 1 ? habit.currentStreak + 1 : 1;
  } else {
    habit.currentStreak = 1;
  }
  habit.longestStreak = Math.max(habit.longestStreak, habit.currentStreak);
  habit.lastCompletedDate = today;
  habit.completions.push(today);
  await habit.save();
  return habit.toObject();
};

export const getHabitStatsService = async (userId: string, habitId: string) => {
  const habit = await HabitModel.findOne({ _id: habitId, userId });
  if (!habit) throw createError('Habit not found', 404);
  const thirtyAgo = new Date();
  thirtyAgo.setDate(thirtyAgo.getDate() - 30);
  const recent = habit.completions.filter(d => d >= thirtyAgo).map(d => d.toISOString());
  return { habitId, currentStreak: habit.currentStreak, longestStreak: habit.longestStreak, totalCompletions: habit.completions.length, completionRate: Math.round((recent.length / 30) * 100), recentCompletions: recent };
};
