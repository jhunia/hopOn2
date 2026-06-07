import { create } from 'zustand';
import type { User } from '@/types';
import api from '@/lib/api';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (user: User, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  fetchUser: () => Promise<void>;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  login: (user, accessToken, refreshToken) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));
    set({ user, isAuthenticated: true, isLoading: false });
  },

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },

  fetchUser: async () => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        set({ user: null, isAuthenticated: false, isLoading: false });
        return;
      }

      // Handle mock tokens — restore user from localStorage (dev only)
      const isMockToken = [
        'mock-jwt-token',
        'mock-company-jwt-token',
        'mock-admin-jwt-token',
      ].includes(token);

      if (isMockToken) {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          set({ user: JSON.parse(storedUser), isAuthenticated: true, isLoading: false });
          return;
        } else {
          set({ user: null, isAuthenticated: false, isLoading: false });
          return;
        }
      }

      const { data } = await api.get('/auth/me');
      set({ user: data.data, isAuthenticated: true, isLoading: false });
    } catch {
      // Fallback: restore from localStorage if API fails in dev
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        set({ user: JSON.parse(storedUser), isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    }
  },

  hydrate: () => {
    const token = localStorage.getItem('accessToken');
    const storedUser = localStorage.getItem('user');
    if (storedUser && token) {
      set({ user: JSON.parse(storedUser), isAuthenticated: true, isLoading: false });
    } else {
      set({ isLoading: false });
    }
  },
}));

// Automatically trigger hydration/fetch on client module load
if (typeof window !== 'undefined') {
  useAuthStore.getState().hydrate();
  useAuthStore.getState().fetchUser();
}

