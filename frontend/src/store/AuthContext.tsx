import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { authService } from '../services/authService';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, fullName?: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Skip auto-check for now to avoid blocking render
        setLoading(false);

        // Commented out for debugging
        /*
        const initAuth = async () => {
            try {
                if (authService.isAuthenticated()) {
                    const currentUser = await authService.getCurrentUser();
                    setUser(currentUser);
                }
            } catch (error) {
                console.error('Failed to get current user:', error);
                authService.removeToken();
            } finally {
                setLoading(false);
            }
        };
        initAuth();
        */
    }, []);

    const login = async (email: string, password: string) => {
        const tokenData = await authService.login({ email, password });
        authService.setToken(tokenData.access_token);
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
    };

    const register = async (email: string, password: string, fullName?: string) => {
        const newUser = await authService.register({ email, password, full_name: fullName });
        // Auto-login after registration
        await login(email, password);
    };

    const logout = () => {
        authService.removeToken();
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
