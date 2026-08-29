import { supabase, isSupabaseConfigured } from "./supabaseClient";

const LOCAL_AUTH_KEY = "schemesetu:auth";

export interface LocalUser {
  name: string;
  email: string;
}

export function getLocalUser(): LocalUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(LOCAL_AUTH_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function setLocalUser(user: LocalUser) {
  if (typeof window !== "undefined") {
    localStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(user));
  }
}

export function clearLocalUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(LOCAL_AUTH_KEY);
  }
}

/**
 * Sign in / sign up. Uses real Supabase auth when a project is configured
 * (see supabaseClient.ts); otherwise falls back to a local-only "session"
 * so the hackathon prototype always works, judges included.
 */
export async function signIn(
  name: string,
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  if (isSupabaseConfigured && supabase) {
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (!signInError) {
      setLocalUser({ name, email });
      return { ok: true };
    }
    // Not registered yet — try sign up
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });
    if (signUpError) return { ok: false, error: signUpError.message };
    setLocalUser({ name, email });
    return { ok: true };
  }

  // Local demo mode — no real backend, just remembers the founder locally
  setLocalUser({ name, email });
  return { ok: true };
}

export async function signOut() {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
  clearLocalUser();
}
