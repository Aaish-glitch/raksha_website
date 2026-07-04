import { apiService } from './api.service';
import { IUser, IApiResponse } from 'types/index';

export class AuthService {
  async register(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) {
    const response = await apiService.post<IApiResponse<{ user: IUser; token: string }>>(
      '/users/register',
      { email, password, firstName, lastName },
    );
    return response.data;
  }

  async login(email: string, password: string) {
    const response = await apiService.post<IApiResponse<{ user: IUser; token: string }>>(
      '/users/login',
      { email, password },
    );
    return response.data;
  }

  async getProfile() {
    const response = await apiService.get<IApiResponse<IUser>>('/users/profile');
    return response.data;
  }

  async updateProfile(updates: Partial<IUser>) {
    const response = await apiService.put<IApiResponse<IUser>>('/users/profile', updates);
    return response.data;
  }

  logout() {
    localStorage.removeItem('authToken');
  }
}

export const authService = new AuthService();
