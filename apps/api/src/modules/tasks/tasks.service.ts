import { TaskModel } from '../../models/Task';
import { createError } from '../../middleware/errorHandler';

export const getTasksService = async (userId: string, q: any) => {
  const { page = 1, limit = 20, isCompleted, priority, search } = q;
  const filter: any = { userId, deletedAt: null };
  if (isCompleted !== undefined) filter.isCompleted = isCompleted;
  if (priority) filter.priority = priority;
  if (search) filter.title = { $regex: search, $options: 'i' };
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    TaskModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    TaskModel.countDocuments(filter),
  ]);
  return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
};

export const createTaskService = async (userId: string, data: any) => {
  return (await TaskModel.create({ userId, ...data })).toObject();
};

export const updateTaskService = async (userId: string, taskId: string, data: any) => {
  const task = await TaskModel.findOneAndUpdate({ _id: taskId, userId, deletedAt: null }, data, { new: true, runValidators: true });
  if (!task) throw createError('Task not found', 404);
  return task.toObject();
};

export const deleteTaskService = async (userId: string, taskId: string) => {
  const task = await TaskModel.findOneAndUpdate({ _id: taskId, userId, deletedAt: null }, { deletedAt: new Date() }, { new: true });
  if (!task) throw createError('Task not found', 404);
  return { message: 'Task deleted' };
};

export const toggleTaskCompleteService = async (userId: string, taskId: string) => {
  const task = await TaskModel.findOne({ _id: taskId, userId, deletedAt: null });
  if (!task) throw createError('Task not found', 404);
  task.isCompleted = !task.isCompleted;
  await task.save();
  return task.toObject();
};
