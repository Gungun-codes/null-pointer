"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabaseClient";

export default function SignInPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn(name, email, password || "demo-password");
    setLoading(false);
    if (res.ok) {
      router.push("/recommend");
    } else {
      setError(res.error ?? "Something went wrong — try again.");
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Welcome
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        Sign in to SchemeSetu
      </h1>
      <p className="mt-2 text-sm text-[var(--color-ink)]/70">
        {isSupabaseConfigured
          ? "Your profile and matches are saved to your account."
          : "Demo mode — your details stay in this browser only."}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-4 rounded-2xl border border-[var(--color-line)] bg-white/60 p-6"
      >
        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Your name
          </span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            placeholder="Gungun Jain"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Email
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            placeholder="you@example.com"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Password {!isSupabaseConfigured && "(optional in demo mode)"}
          </span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            placeholder="••••••••"
          />
        </label>

        {error && (
          <p className="text-sm text-[var(--color-clay)]">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[var(--color-teal-900)] py-3 text-sm font-medium text-[var(--color-cream)] disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Continue →"}
        </button>
      </form>
    </div>
  );
}
