import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { auth } from '../lib/firebase';
import { ensureInitialFirestoreSeed } from '../lib/firestoreService';
import { AdminProfileRecord } from '../shared/catalogTypes';

const ADMIN_TOKEN_STORAGE_KEY = 'samrise_admin_token';

interface AuthContextValue {
  user: User | null;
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
    id: 'vercel-admin',
    uid: 'vercel-admin',
    email,
    fullName: email.split('@')[0] || 'Admin',
    role: 'super_admin',
    active: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AdminProfileRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const restoreSession = useCallback(async () => {
    const token =
      typeof window !== 'undefined' ? window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) : null;
    if (!token) {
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
        setProfile(null);
        setLoading(false);
        return;
      }
      const data = (await res.json()) as { email?: string };
      await ensureInitialFirestoreSeed(data.email || 'admin@stesamrise.ma').catch(() => {});
      setProfile(buildAdminProfile(data.email || 'admin@stesamrise.ma'));
      setAuthError('');
    } catch {
      window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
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

      // Silently bridge Firebase Auth if matching account exists (non-blocking)
      try {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        setUser(cred.user);
        await ensureInitialFirestoreSeed(data.email || email.trim()).catch(() => {});
      } catch {
        // Ignore Firebase Auth errors; Vercel session is authoritative
      }

      setProfile(buildAdminProfile(data.email || email.trim()));
      setAuthError('');
      return true;
    } catch {
      setAuthError('Impossible de contacter le serveur de connexion Vercel.');
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    return false;
  };

  const requestPasswordReset = async (email: string) => {
    setAuthError('');
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
    }
    try {
      await signOut(auth);
    } catch {
      // Ignore Firebase signOut errors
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
