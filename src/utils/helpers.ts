import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, parseISO } from 'date-fns';

// ── Tailwind class merger ─────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Date formatters ───────────────────────────────────────────────────────────
export const formatDate = (iso: string) => format(parseISO(iso), 'MMM d, yyyy');
export const formatDateTime = (iso: string) => format(parseISO(iso), 'MMM d, yyyy · h:mm a');
export const formatDateInput = (iso: string) => format(parseISO(iso), 'yyyy-MM-dd');
export const todayISO = () => format(new Date(), 'yyyy-MM-dd');
export const nowISO = () => new Date().toISOString();

// ── Number formatters ─────────────────────────────────────────────────────────
export const formatCalories = (cal: number) => `${cal.toLocaleString()} kcal`;
export const formatDuration = (mins: number) => {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};
export const formatWeight = (kg: number) => `${kg} kg`;

// ── Workout type label map ────────────────────────────────────────────────────
export const WORKOUT_TYPE_LABELS: Record<string, string> = {
  STRENGTH: 'Strength',
  CARDIO: 'Cardio',
  FLEXIBILITY: 'Flexibility',
  HIIT: 'HIIT',
  YOGA: 'Yoga',
  SPORTS: 'Sports',
  OTHER: 'Other',
};

export const WORKOUT_TYPE_COLORS: Record<string, string> = {
  STRENGTH: '#16a34a',
  CARDIO: '#2563eb',
  FLEXIBILITY: '#9333ea',
  HIIT: '#dc2626',
  YOGA: '#0891b2',
  SPORTS: '#d97706',
  OTHER: '#6b7280',
};

export const MEAL_TYPE_LABELS: Record<string, string> = {
  BREAKFAST: 'Breakfast',
  LUNCH: 'Lunch',
  DINNER: 'Dinner',
  SNACK: 'Snack',
};
