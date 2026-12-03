import {
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { auth, googleAuthProvider } from '../lib/firebase';
import {
  ensureInitialFirestoreSeed,
  resolveAuthorizedAdminProfile,
} from '../lib/firestoreService';
import { AdminProfileRecord } from '../shared/catalogTypes';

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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AdminProfileRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const hydrateAdminSession = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser) {
      setUser(null);
      setProfile(null);
      setLoading(false);
      return false;
    }

    try {
      const resolved = await resolveAuthorizedAdminProfile(firebaseUser);
      if (!resolved) {
        await signOut(auth);
        setUser(null);
        setProfile(null);
        setAuthError(
          'Accès refusé : ce compte ne dispose pas des autorisations administrateur STE SAM RISE.'
        );
        setLoading(false);
        return false;
      }

      try {
        await ensureInitialFirestoreSeed(resolved.email);
      } catch (seedErr) {
        console.warn('Initial Firestore seed deferred:', seedErr);
      }
      setUser(firebaseUser);
      setProfile(resolved);
      setAuthError('');
      setLoading(false);
      return true;
    } catch (err) {
      console.error('Admin verification error:', err);
      const detail = err instanceof Error ? err.message : '';
      setUser(null);
      setProfile(null);
      setAuthError(
        detail.includes('Missing or insufficient permissions')
          ? 'Accès Firestore refusé pour ce compte. Vérifiez que votre e-mail est autorisé.'
          : 'Impossible de vérifier les autorisations administrateur.'
      );
      setLoading(false);
      return false;
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      void hydrateAdminSession(nextUser);
    });
    return () => unsubscribe();
  }, [hydrateAdminSession]);

  const loginWithEmail = async (email: string, password: string): Promise<boolean> => {
    setAuthError('');
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (!cred.user.emailVerified) {
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // Ignore rate-limiting errors when sending verification mail
        }
        await signOut(auth);
        setAuthError(
          'Adresse e-mail non vérifiée : un lien de vérification vient d’être envoyé à votre boîte mail. Cliquez dessus puis réessayez, ou cliquez sur « Continuer avec Google (Admin) ».'
        );
        return false;
      }
      return await hydrateAdminSession(cred.user);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'La connexion par e-mail/mot de passe n’est pas activée dans Firebase Console. Utilisez le bouton « Continuer avec Google (Admin) » en haut avec badreddineelmassoudi@gmail.com ou ossamaaiweb@gmail.com, ou activez Email/Password dans Firebase Console.'
        );
      } else if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthError(
          'E-mail ou mot de passe incorrect (ou compte non créé dans Firebase Auth). Vous pouvez entrer directement via « Continuer avec Google (Admin) ».'
        );
      } else if (code === 'auth/too-many-requests') {
        setAuthError('Trop de tentatives. Veuillez réessayer dans quelques minutes.');
      } else {
        setAuthError(`Échec de la connexion (${code || 'erreur inconnue'}).`);
      }
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    setAuthError('');
    try {
      const cred = await signInWithPopup(auth, googleAuthProvider);
      return await hydrateAdminSession(cred.user);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-blocked') {
        setAuthError(
          'La fenêtre Google a été bloquée par le navigateur. Autorisez les popups ou ouvrez le site dans un nouvel onglet.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'Ce domaine n’est pas encore autorisé dans Firebase Console → Authentication → Settings → Authorized domains.'
        );
      } else if (code !== 'auth/popup-closed-by-user') {
        setAuthError(`La connexion Google a échoué (${code || 'interrompue'}).`);
      }
      return false;
    }
  };

  const requestPasswordReset = async (email: string) => {
    setAuthError('');
    await sendPasswordResetEmail(auth, email.trim());
  };

  const logout = async () => {
    await signOut(auth);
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
