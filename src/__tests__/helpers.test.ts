import { describe, it, expect } from 'vitest';
import { cn, formatDuration, formatCalories, WORKOUT_TYPE_LABELS, MEAL_TYPE_LABELS } from '@/utils/helpers';

describe('cn (class merger)', () => {
  it('merges classes correctly', () => {
    expect(cn('px-4 py-2', 'text-sm')).toBe('px-4 py-2 text-sm');
  });

  it('resolves tailwind conflicts', () => {
    expect(cn('px-4', 'px-6')).toBe('px-6');
  });

  it('handles conditional classes', () => {
    expect(cn('base', false && 'nope', 'yes')).toBe('base yes');
  });
});

describe('formatDuration', () => {
  it('returns minutes for < 1 hour', () => {
    expect(formatDuration(45)).toBe('45m');
  });

  it('returns hours and minutes', () => {
    expect(formatDuration(90)).toBe('1h 30m');
  });

  it('returns whole hours with no minutes', () => {
    expect(formatDuration(120)).toBe('2h');
  });
});

describe('formatCalories', () => {
  it('formats calories with kcal suffix', () => {
    expect(formatCalories(2500)).toBe('2,500 kcal');
  });

  it('formats zero correctly', () => {
    expect(formatCalories(0)).toBe('0 kcal');
  });
});

describe('WORKOUT_TYPE_LABELS', () => {
  it('has label for STRENGTH', () => {
    expect(WORKOUT_TYPE_LABELS.STRENGTH).toBe('Strength');
  });

  it('has label for all expected types', () => {
    const types = ['STRENGTH','CARDIO','FLEXIBILITY','HIIT','YOGA','SPORTS','OTHER'];
    types.forEach((t) => expect(WORKOUT_TYPE_LABELS[t]).toBeDefined());
  });
});

describe('MEAL_TYPE_LABELS', () => {
  it('has label for all meal types', () => {
    const meals = ['BREAKFAST','LUNCH','DINNER','SNACK'];
    meals.forEach((m) => expect(MEAL_TYPE_LABELS[m]).toBeDefined());
  });
});
