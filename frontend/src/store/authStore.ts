import { create } from 'zustand';
import { IUser } from 'types/index';
import { authService } from '@services/auth.service';

interface AuthStore {
  user: IUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  register: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: IUser | null) => void;
  loadProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('authToken'),
  isLoading: false,
  error: null,

  register: async (email, password, firstName, lastName) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.register(email, password, firstName, lastName);
      if (response.success) {
        localStorage.setItem('authToken', response.data!.token);
        set({ user: response.data!.user, token: response.data!.token });
      }
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'Registration failed' });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.login(email, password);
      if (response.success) {
        localStorage.setItem('authToken', response.data!.token);
        set({ user: response.data!.user, token: response.data!.token });
      }
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'Login failed' });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    authService.logout();
    set({ user: null, token: null });
  },

  setUser: (user) => {
    set({ user });
  },

  loadProfile: async () => {
    set({ isLoading: true });
    try {
      const response = await authService.getProfile();
      if (response.success) {
        set({ user: response.data! });
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
