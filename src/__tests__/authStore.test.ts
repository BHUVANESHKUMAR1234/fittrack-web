import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '@/store/authStore';
import type { User } from '@/types';

const mockUser: User = {
  id: 'uuid-001',
  email: 'test@fittrack.com',
  firstName: 'John',
  lastName: 'Doe',
  role: 'USER',
  streakDays: 5,
  createdAt: '2024-01-01T00:00:00Z',
};

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  it('initialises as unauthenticated', () => {
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
  });

  it('setAuth sets user and tokens', () => {
    useAuthStore.getState().setAuth(mockUser, 'access_tok', 'refresh_tok');
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user?.email).toBe('test@fittrack.com');
    expect(state.accessToken).toBe('access_tok');
    expect(state.refreshToken).toBe('refresh_tok');
  });

  it('setUser updates only user', () => {
    useAuthStore.getState().setAuth(mockUser, 'tok', 'ref');
    const updated = { ...mockUser, firstName: 'Jane' };
    useAuthStore.getState().setUser(updated);
    expect(useAuthStore.getState().user?.firstName).toBe('Jane');
    expect(useAuthStore.getState().accessToken).toBe('tok');
  });

  it('logout clears all auth state', () => {
    useAuthStore.getState().setAuth(mockUser, 'tok', 'ref');
    useAuthStore.getState().logout();
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.refreshToken).toBeNull();
  });
});
