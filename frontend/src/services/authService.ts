import api from './api';
import { LoginCredentials, RegisterData, AuthToken, User } from '../types';

export const authService = {
    async login(credentials: LoginCredentials): Promise<AuthToken> {
        const response = await api.post<AuthToken>('/api/v1/auth/login', credentials);
        return response.data;
    },

    async register(data: RegisterData): Promise<User> {
        const response = await api.post<User>('/api/v1/auth/register', data);
        return response.data;
    },

    async getCurrentUser(): Promise<User> {
        const response = await api.get<User>('/api/v1/auth/me');
        return response.data;
    },

    setToken(token: string) {
        localStorage.setItem('access_token', token);
    },

    getToken(): string | null {
        return localStorage.getItem('access_token');
    },

    removeToken() {
        localStorage.removeItem('access_token');
    },

    isAuthenticated(): boolean {
        return !!this.getToken();
    },
};
