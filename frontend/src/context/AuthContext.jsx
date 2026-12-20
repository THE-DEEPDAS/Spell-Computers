import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { userAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  const persistSession = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    if (newToken) {
      localStorage.setItem('token', newToken);
    } else {
      localStorage.removeItem('token');
    }
    if (newUser) {
      localStorage.setItem('user', JSON.stringify(newUser));
    } else {
      localStorage.removeItem('user');
    }
  };

  const refreshProfile = useCallback(async () => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      persistSession(null, null);
      setLoading(false);
      return null;
    }

    try {
      const res = await userAPI.getProfile();
      if (res?.data) {
        persistSession(storedToken, res.data);
        return res.data;
      }
    } catch {
      persistSession(null, null);
    } finally {
      setLoading(false);
    }
    return null;
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = async (credentials) => {
    const res = await userAPI.login(credentials);
    const { token: newToken, user: newUser } = res.data;
    persistSession(newToken, newUser);
    return newUser;
  };

  const adminLogin = async (credentials) => {
    const res = await userAPI.adminLogin(credentials);
    const { token: newToken, user: newUser } = res.data;
    persistSession(newToken, newUser);
    return newUser;
  };

  const setSessionFromOtp = (newToken, newUser) => {
    persistSession(newToken, newUser);
  };

  const logout = () => {
    persistSession(null, null);
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(user && token),
    isAdmin: user?.role === 'admin',
    login,
    adminLogin,
    setSessionFromOtp,
    logout,
    refreshProfile,
    updateUser: (updatedUser) => persistSession(token, updatedUser),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
