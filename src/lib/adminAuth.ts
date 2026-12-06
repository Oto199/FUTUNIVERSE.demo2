import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { firebaseApp } from './firebase';

/**
 * Admin sign-in with Google (Firebase Authentication).
 *
 * Who is an admin is decided in three places that must list the same Google accounts:
 *  - VITE_ADMIN_EMAILS (Netlify env var): only shows/hides the admin panel in the browser
 *  - firestore.rules isAdmin(): the real protection for database writes and messages
 *  - ADMIN_EMAILS (Netlify env var): protects the AI jersey-analysis function
 */
export const ADMIN_EMAILS: string[] = String(import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map(e => e.trim().toLowerCase())
  .filter(Boolean);

const auth = firebaseApp ? getAuth(firebaseApp) : null;

export function isAdminUser(user: User | null): boolean {
  return !!user && user.emailVerified && !!user.email && ADMIN_EMAILS.includes(user.email.toLowerCase());
}

export function watchAdminUser(onChange: (user: User | null) => void): () => void {
  if (!auth) {
    onChange(null);
    return () => {};
  }
  return onAuthStateChanged(auth, onChange);
}

export async function signInAdmin(): Promise<User> {
  if (!auth) throw new Error('Firebase is not configured');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  if (auth) await signOut(auth);
}

/** Authorization header for admin-only server functions (Firebase ID token, refreshed automatically). */
export async function adminAuthHeader(): Promise<Record<string, string>> {
  const token = await auth?.currentUser?.getIdToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
