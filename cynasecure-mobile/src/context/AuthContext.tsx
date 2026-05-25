// src/context/AuthContext.tsx - Auth en mode démo (pas besoin d'API)

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setIsLoading(false);

    if (!email || !password) return { success: false, error: 'Email et mot de passe requis' };
    if (password.length < 4) return { success: false, error: 'Mot de passe trop court' };

    setUser({
      id: 'user-1',
      name: email.split('@')[0],
      email,
      phone: '+33 6 00 00 00 00',
      company: 'Mon Entreprise',
    });
    return { success: true };
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);

    if (!name || !email || !password) return { success: false, error: 'Tous les champs sont requis' };
    if (password.length < 6) return { success: false, error: 'Mot de passe : minimum 6 caractères' };

    setUser({ id: 'user-1', name, email });
    return { success: true };
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    setUser(null);
    setIsLoading(false);
  }, []);

  const updateProfile = useCallback(async (data: Partial<User>) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setUser((prev) => (prev ? { ...prev, ...data } : prev));
    setIsLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
