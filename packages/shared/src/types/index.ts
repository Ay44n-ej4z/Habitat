// ─── User ────────────────────────────────────────────────────────────────────

export interface User {
  _id: string;
  email: string;
  name: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Task ────────────────────────────────────────────────────────────────────

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  _id: string;
  userId: string;
  title: string;
  description?: string;
  dueDate?: string;
  isCompleted: boolean;
  priority: TaskPriority;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  dueDate?: string;
  priority?: TaskPriority;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  dueDate?: string | null;
  priority?: TaskPriority;
  isCompleted?: boolean;
}

// ─── Habit ───────────────────────────────────────────────────────────────────

export type HabitFrequency = 'daily' | 'weekly';

export interface Habit {
  _id: string;
  userId: string;
  title: string;
  frequency: HabitFrequency;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate?: string;
  completions: string[];
  createdAt: string;
  updatedAt: string;
}

export interface HabitStats {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate: number;
  recentCompletions: string[];
}

export interface CreateHabitPayload {
  title: string;
  frequency?: HabitFrequency;
}

export interface UpdateHabitPayload {
  title?: string;
  frequency?: HabitFrequency;
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface VerifyEmailPayload {
  email: string;
  otp: string;
}

// ─── API Response Wrappers ────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  statusCode?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ─── Offline Queue ────────────────────────────────────────────────────────────

export type QueuedActionType = 'CREATE' | 'UPDATE' | 'DELETE' | 'TOGGLE_COMPLETE' | 'HABIT_CHECKIN';
export type QueuedEntityType = 'task' | 'habit';

export interface QueuedAction {
  id: string;
  type: QueuedActionType;
  entity: QueuedEntityType;
  entityId?: string;
  payload?: unknown;
  timestamp: number;
  retries: number;
  tempId?: string;
}
