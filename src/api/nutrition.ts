import { apiClient } from './client';
import type { ApiResponse, NutritionLog, NutritionLogRequest, PageResponse } from '@/types';

export const nutritionApi = {
  add: async (data: NutritionLogRequest): Promise<NutritionLog> => {
    const res = await apiClient.post<ApiResponse<NutritionLog>>('/nutrition', data);
    return res.data.data;
  },

  getAll: async (page = 0, size = 20): Promise<PageResponse<NutritionLog>> => {
    const res = await apiClient.get<ApiResponse<PageResponse<NutritionLog>>>(
      `/nutrition?page=${page}&size=${size}`
    );
    return res.data.data;
  },

  getByDate: async (date: string): Promise<NutritionLog[]> => {
    const res = await apiClient.get<ApiResponse<NutritionLog[]>>(
      `/nutrition/daily?date=${date}`
    );
    return res.data.data;
  },

  update: async (id: string, data: NutritionLogRequest): Promise<NutritionLog> => {
    const res = await apiClient.put<ApiResponse<NutritionLog>>(`/nutrition/${id}`, data);
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/nutrition/${id}`);
  },
};
