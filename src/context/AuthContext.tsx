import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AdminProfileRecord } from '../shared/catalogTypes';

const ADMIN_TOKEN_KEY = 'samrise_admin_token';

export function getStoredAdminToken(): string | null {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredAdminToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage quota / private browsing errors
  }
}

interface AuthContextValue {
  user: { email: string; uid: string } | null;
  profile: AdminProfileRecord | null;
  loading: boolean;
  authError: string;
  clearAuthError: () => void;
  loginWithEmail: (email: string, password: string) => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ email: string; uid: string } | null>(null);
  const [profile, setProfile] = useState<AdminProfileRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const verifySession = useCallback(async () => {
    const token = getStoredAdminToken();
    if (!token) {
      setUser(null);
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/admin/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setStoredAdminToken(null);
        setUser(null);
        setProfile(null);
        setLoading(false);
        return;
      }
      const data = (await res.json()) as { profile: AdminProfileRecord };
      setUser({ email: data.profile.email, uid: data.profile.uid });
      setProfile(data.profile);
    } catch {
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void verifySession();
  }, [verifySession]);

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
        profile?: AdminProfileRecord;
        error?: string;
      };

      if (!res.ok || !data.token || !data.profile) {
        setAuthError(data.error || 'E-mail ou mot de passe incorrect.');
        return false;
      }

      setStoredAdminToken(data.token);
      setUser({ email: data.profile.email, uid: data.profile.uid });
      setProfile(data.profile);
      setAuthError('');
      return true;
    } catch {
      setAuthError('Impossible de joindre le serveur d’authentification.');
      return false;
    }
  };

  const requestPasswordReset = async (_email: string): Promise<void> => {
    setAuthError(
      'La réinitialisation du mot de passe se fait via les variables d’environnement Vercel (ADMIN_EMAIL / ADMIN_PASSCODE).'
    );
  };

  const logout = async () => {
    setStoredAdminToken(null);
    setUser(null);
    setProfile(null);
    setAuthError('');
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
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
