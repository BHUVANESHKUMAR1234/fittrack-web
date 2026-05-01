import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { workoutApi } from '@/api/workout';
import type { WorkoutSessionRequest } from '@/types';

export const WORKOUT_KEYS = {
  all: ['workouts'] as const,
  list: (page: number) => ['workouts', 'list', page] as const,
  detail: (id: string) => ['workouts', id] as const,
};

export function useWorkouts(page = 0) {
  return useQuery({
    queryKey: WORKOUT_KEYS.list(page),
    queryFn: () => workoutApi.getAll(page),
  });
}

export function useWorkout(id: string) {
  return useQuery({
    queryKey: WORKOUT_KEYS.detail(id),
    queryFn: () => workoutApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: WorkoutSessionRequest) => workoutApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: WORKOUT_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['progress'] });
      toast.success('Workout logged successfully!');
    },
    onError: () => toast.error('Failed to log workout.'),
  });
}

export function useUpdateWorkout(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: WorkoutSessionRequest) => workoutApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: WORKOUT_KEYS.all });
      queryClient.invalidateQueries({ queryKey: WORKOUT_KEYS.detail(id) });
      toast.success('Workout updated!');
    },
    onError: () => toast.error('Failed to update workout.'),
  });
}

export function useDeleteWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => workoutApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: WORKOUT_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['progress'] });
      toast.success('Workout deleted.');
    },
    onError: () => toast.error('Failed to delete workout.'),
  });
}
