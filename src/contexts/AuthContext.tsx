'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ApiError, User, UsersService } from '../services/api'; // Assuming UsersService handles auth and User model is generated
import { OpenAPI } from '../services/api/core/OpenAPI';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
  error: string | null;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    // Set the API base URL dynamically
    OpenAPI.BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.homegreenhome.com/v1';

    // On mount, try to load token and user from localStorage or cookies
    const storedToken = localStorage.getItem('authToken');
    const storedRefreshToken = localStorage.getItem('refreshToken');
    const storedUser = localStorage.getItem('authUser');

    if (storedToken && storedRefreshToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await UsersService.postUsersLogin( { email, password  });
      const { authToken: newToken, refreshToken: newRefreshToken, user: newUser } = response;

      if (!newToken || !newRefreshToken || !newUser) {
        throw new Error(t('loginPage.invalidLoginResponse'));
      }
      setToken(newToken);
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('authToken', newToken);
      localStorage.setItem('refreshToken', newRefreshToken);
      localStorage.setItem('authUser', JSON.stringify(newUser));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message); // Or parse err.body for more specific error messages
      } else {
        setError(t('loginPage.unexpectedLoginError'));
      }
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      await UsersService.postUsersRegister( { email, password });
      await login(email, password);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred during registration.');
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('authUser');
    // In a real app, you might also want to call a backend logout endpoint
  };

  const refreshUser = async () => {
    if (isAuthenticated && token) {
      try {
        const refreshedUser = await UsersService.getUsersMe();
        setUser(refreshedUser);
        localStorage.setItem('authUser', JSON.stringify(refreshedUser));
      } catch (err) {
        console.error("Failed to refresh user data:", err);
        // Optionally, log out the user if refresh fails due to invalid token
        logout();
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, register, logout, loading, error, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
