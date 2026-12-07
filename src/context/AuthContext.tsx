import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ADMIN_TOKEN_STORAGE_KEY } from '../lib/apiService';
import { AdminProfileRecord } from '../shared/catalogTypes';

interface AuthContextValue {
  user: { email: string } | null;
  profile: AdminProfileRecord | null;
  loading: boolean;
  authError: string;
  clearAuthError: () => void;
  loginWithEmail: (email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function buildAdminProfile(email: string): AdminProfileRecord {
  return {
    id: 'neon-admin',
    uid: 'neon-admin',
    email,
    fullName: email.split('@')[0] || 'Admin',
    role: 'super_admin',
    active: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [profile, setProfile] = useState<AdminProfileRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const restoreSession = useCallback(async () => {
    const token =
      typeof window !== 'undefined' ? window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) : null;
    if (!token) {
      setUser(null);
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/admin/session', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
        setUser(null);
        setProfile(null);
        setLoading(false);
        return;
      }
      const data = (await res.json()) as { email?: string };
      const email = data.email || 'admin@stesamrise.ma';
      setUser({ email });
      setProfile(buildAdminProfile(email));
      setAuthError('');
    } catch {
      window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  const loginWithEmail = async (email: string, password: string): Promise<boolean> => {
    setAuthError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        email?: string;
        error?: string;
      };

      if (!res.ok || !data.token) {
        setAuthError(data.error || 'E-mail ou mot de passe incorrect.');
        return false;
      }

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, data.token);
      }

      const resolvedEmail = data.email || email.trim();
      setUser({ email: resolvedEmail });
      setProfile(buildAdminProfile(resolvedEmail));
      setAuthError('');
      return true;
    } catch {
      setAuthError('Impossible de contacter le serveur de connexion.');
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    return false;
  };

  const requestPasswordReset = async (_email: string) => {
    setAuthError(
      'La réinitialisation du mot de passe se fait via les variables d’environnement (ADMIN_PASSCODE) sur Vercel.'
    );
  };

  const logout = async () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
    }
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        authError,
        clearAuthError: () => setAuthError(''),
        loginWithEmail,
        loginWithGoogle,
        requestPasswordReset,
        logout,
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
