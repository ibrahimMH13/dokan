import api from './api';
import Cookies from 'js-cookie';

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at?: string;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export const authApi = {
  async login(data: LoginData): Promise<AuthResponse> {
    const response = await api.post('/login', data);
    const { token } = response.data;
    Cookies.set('auth_token', token, { expires: 7 });
    return response.data;
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post('/register', data);
    const { token } = response.data;
    Cookies.set('auth_token', token, { expires: 7 });
    return response.data;
  },

  async logout(): Promise<void> {
    try {
      await api.post('/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      Cookies.remove('auth_token');
    }
  },

  async me(): Promise<{ user: User }> {
    const response = await api.get('/user');
    return response.data;
  },

  isAuthenticated(): boolean {
    return !!Cookies.get('auth_token');
  },

  getToken(): string | undefined {
    return Cookies.get('auth_token');
  }
};