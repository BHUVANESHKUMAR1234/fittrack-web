import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { nutritionApi } from '@/api/nutrition';
import { todayISO } from '@/utils/helpers';
import type { NutritionLogRequest } from '@/types';

export const NUTRITION_KEYS = {
  all: ['nutrition'] as const,
  list: (page: number) => ['nutrition', 'list', page] as const,
  daily: (date: string) => ['nutrition', 'daily', date] as const,
};

export function useNutritionLogs(page = 0) {
  return useQuery({
    queryKey: NUTRITION_KEYS.list(page),
    queryFn: () => nutritionApi.getAll(page),
  });
}

export function useDailyNutrition(date = todayISO()) {
  return useQuery({
    queryKey: NUTRITION_KEYS.daily(date),
    queryFn: () => nutritionApi.getByDate(date),
  });
}

export function useAddNutrition() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: NutritionLogRequest) => nutritionApi.add(data),
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: NUTRITION_KEYS.all });
      queryClient.invalidateQueries({ queryKey: NUTRITION_KEYS.daily(vars.logDate) });
      queryClient.invalidateQueries({ queryKey: ['progress'] });
      toast.success('Nutrition entry added!');
    },
    onError: () => toast.error('Failed to add entry.'),
  });
}

export function useUpdateNutrition(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: NutritionLogRequest) => nutritionApi.update(id, data),
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: NUTRITION_KEYS.all });
      queryClient.invalidateQueries({ queryKey: NUTRITION_KEYS.daily(vars.logDate) });
      toast.success('Entry updated!');
    },
    onError: () => toast.error('Failed to update entry.'),
  });
}

export function useDeleteNutrition() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => nutritionApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NUTRITION_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['progress'] });
      toast.success('Entry deleted.');
    },
    onError: () => toast.error('Failed to delete entry.'),
  });
}
