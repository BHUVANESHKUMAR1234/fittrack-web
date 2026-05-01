import { useQuery } from '@tanstack/react-query';
import { progressApi } from '@/api/progress';

export function useProgress() {
  return useQuery({
    queryKey: ['progress'],
    queryFn: progressApi.getSummary,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
