import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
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
    try {
      const res = await fetch('/api/admin/session', {
        credentials: 'include',
      });
      if (!res.ok) {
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
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        email?: string;
        error?: string;
      };

      if (!res.ok || !data.email) {
        setAuthError(data.error || 'E-mail ou mot de passe incorrect.');
        return false;
      }

      setUser({ email: data.email });
      setProfile(buildAdminProfile(data.email));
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
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // Ignore network errors during logout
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
