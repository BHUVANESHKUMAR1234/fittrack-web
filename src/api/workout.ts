import { apiClient } from './client';
import type { ApiResponse, PageResponse, WorkoutSession, WorkoutSessionRequest } from '@/types';

export const workoutApi = {
  create: async (data: WorkoutSessionRequest): Promise<WorkoutSession> => {
    const res = await apiClient.post<ApiResponse<WorkoutSession>>('/workouts', data);
    return res.data.data;
  },

  getAll: async (page = 0, size = 20): Promise<PageResponse<WorkoutSession>> => {
    const res = await apiClient.get<ApiResponse<PageResponse<WorkoutSession>>>(
      `/workouts?page=${page}&size=${size}`
    );
    return res.data.data;
  },

  getById: async (id: string): Promise<WorkoutSession> => {
    const res = await apiClient.get<ApiResponse<WorkoutSession>>(`/workouts/${id}`);
    return res.data.data;
  },

  update: async (id: string, data: WorkoutSessionRequest): Promise<WorkoutSession> => {
    const res = await apiClient.put<ApiResponse<WorkoutSession>>(`/workouts/${id}`, data);
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/workouts/${id}`);
  },
};
