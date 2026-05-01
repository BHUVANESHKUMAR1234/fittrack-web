import { apiClient } from './client';
import type { ApiResponse, UpdateProfileRequest, User } from '@/types';

export const userApi = {
  getProfile: async (): Promise<User> => {
    const res = await apiClient.get<ApiResponse<User>>('/users/me');
    return res.data.data;
  },

  updateProfile: async (data: UpdateProfileRequest): Promise<User> => {
    const res = await apiClient.put<ApiResponse<User>>('/users/me', data);
    return res.data.data;
  },
};
