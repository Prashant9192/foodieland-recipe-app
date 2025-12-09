import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

// Simple auth context to manage logged-in user (including admin)
const AuthContext = createContext(null);

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on first render
  useEffect(() => {
    const storedUser = localStorage.getItem('recipe_share_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('recipe_share_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await axios.post(
      `${API_BASE_URL}/login.php`,
      { email, password },
      { headers: { 'Content-Type': 'application/json' } },
    );

    const data = response.data;

    if (data.status !== 'success' || !data.user) {
      throw new Error(data.message || 'Login failed');
    }

    setUser(data.user);
    localStorage.setItem('recipe_share_user', JSON.stringify(data.user));

    return data.user;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('recipe_share_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};


