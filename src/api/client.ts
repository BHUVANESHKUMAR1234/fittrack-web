import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import type { ApiError } from '@/types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// ── Request interceptor: inject JWT ──────────────────────────────────────────
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: handle 401 + global errors ─────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const status = error.response?.status;

    // Attempt token refresh on 401
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = useAuthStore.getState().refreshToken;

      if (refreshToken) {
        try {
          const res = await axios.post(`${BASE_URL}/auth/refresh`, null, {
            headers: { 'X-Refresh-Token': refreshToken },
          });
          const { accessToken } = res.data.data;
          useAuthStore.getState().setTokens(accessToken, refreshToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return apiClient(originalRequest);
        } catch {
          useAuthStore.getState().logout();
          toast.error('Session expired. Please log in again.');
        }
      } else {
        useAuthStore.getState().logout();
      }
    }

    // Surface validation errors
    if (status === 400 && error.response?.data?.fieldErrors) {
      const fields = Object.values(error.response.data.fieldErrors).join(', ');
      toast.error(`Validation error: ${fields}`);
    } else if (status === 403) {
      toast.error('Access denied.');
    } else if (status === 500) {
      toast.error('Server error. Please try again.');
    }

    return Promise.reject(error);
  }
);
