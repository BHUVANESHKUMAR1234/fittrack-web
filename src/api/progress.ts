import { apiClient } from './client';
import type { ApiResponse, ProgressSummary } from '@/types';

export const progressApi = {
  getSummary: async (): Promise<ProgressSummary> => {
    const res = await apiClient.get<ApiResponse<ProgressSummary>>('/progress/summary');
    return res.data.data;
  },

  updateStreak: async (): Promise<void> => {
    await apiClient.post('/progress/streak/update');
  },
};
