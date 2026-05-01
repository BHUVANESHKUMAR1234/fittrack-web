// ─── Enums ────────────────────────────────────────────────────────────────────

export type Role = 'USER' | 'ADMIN';

export type WorkoutType =
  | 'STRENGTH'
  | 'CARDIO'
  | 'FLEXIBILITY'
  | 'HIIT'
  | 'YOGA'
  | 'SPORTS'
  | 'OTHER';

export type MealType = 'BREAKFAST' | 'LUNCH' | 'DINNER' | 'SNACK';

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  heightCm?: number;
  weightKg?: number;
  role: Role;
  streakDays: number;
  createdAt: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  heightCm?: number;
  weightKg?: number;
}

// ─── Workout ──────────────────────────────────────────────────────────────────

export interface ExerciseLog {
  id: string;
  exerciseName: string;
  sets?: number;
  reps?: number;
  weightKg?: number;
  durationSeconds?: number;
  distanceKm?: number;
  orderIndex: number;
}

export interface WorkoutSession {
  id: string;
  name: string;
  workoutType: WorkoutType;
  startedAt: string;
  endedAt?: string;
  durationMinutes?: number;
  caloriesBurned?: number;
  notes?: string;
  createdAt: string;
  exercises: ExerciseLog[];
}

export interface WorkoutSessionRequest {
  name: string;
  workoutType: WorkoutType;
  startedAt: string;
  endedAt?: string;
  durationMinutes?: number;
  caloriesBurned?: number;
  notes?: string;
  exercises: ExerciseLogRequest[];
}

export interface ExerciseLogRequest {
  exerciseName: string;
  sets?: number;
  reps?: number;
  weightKg?: number;
  durationSeconds?: number;
  distanceKm?: number;
  orderIndex: number;
}

// ─── Nutrition ────────────────────────────────────────────────────────────────

export interface NutritionLog {
  id: string;
  logDate: string;
  mealType: MealType;
  foodName: string;
  quantityGrams: number;
  calories: number;
  proteinG?: number;
  carbsG?: number;
  fatG?: number;
  createdAt: string;
}

export interface NutritionLogRequest {
  logDate: string;
  mealType: MealType;
  foodName: string;
  quantityGrams: number;
  calories: number;
  proteinG?: number;
  carbsG?: number;
  fatG?: number;
}

// ─── Progress ─────────────────────────────────────────────────────────────────

export interface NutritionSummary {
  totalCalories: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
  averageDailyCalories: number;
}

export interface ProgressSummary {
  totalWorkouts: number;
  totalMinutesExercised: number;
  totalCaloriesBurned: number;
  currentStreakDays: number;
  longestStreakDays: number;
  averageWorkoutsPerWeek: number;
  workoutsByType: Record<string, number>;
  workoutsByMonth: Record<string, number>;
  nutritionThisWeek: NutritionSummary;
}

// ─── API Wrappers ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
  traceId?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
}

export interface ApiError {
  status: number;
  error: string;
  message: string;
  fieldErrors?: Record<string, string>;
  timestamp: string;
  traceId?: string;
}
