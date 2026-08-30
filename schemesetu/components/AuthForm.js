"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/match";
  const { t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const supabase = createClient();

    if (isSignup) {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${next}`,
        },
      });

      setLoading(false);

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      // If email confirmation is off, Supabase returns a session immediately.
      if (data.session) {
        router.push(next);
        router.refresh();
      } else {
        setMessage(t("confirm_email_msg"));
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      setLoading(false);

      if (signInError) {
        setError(signInError.message);
        return;
      }

      router.push(next);
      router.refresh();
    }
  }

  return (
    <div className="auth-shell">
      <h1>{isSignup ? t("auth_signup_title") : t("auth_login_title")}</h1>
      <p className="sub">{isSignup ? t("auth_signup_sub") : t("auth_login_sub")}</p>

      {error && <div className="auth-error">{error}</div>}
      {message && <div className="auth-success">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <p className="field-label">{t("email_label")}</p>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className="field">
          <p className="field-label">{t("password_label")}</p>
          <input
            type="password"
            required
            minLength={6}
            autoComplete={isSignup ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
        </div>
        <button className="btn-primary" style={{ width: "100%" }} disabled={loading}>
          {loading ? t("please_wait") : isSignup ? t("signup_btn") : t("login_btn")}
        </button>
      </form>

      <p className="auth-switch">
        {isSignup ? (
          <>
            {t("already_account")} <Link href={`/login?next=${next}`}>{t("log_in_link")}</Link>
          </>
        ) : (
          <>
            {t("new_here")} <Link href={`/signup?next=${next}`}>{t("create_account_link")}</Link>
          </>
        )}
      </p>
    </div>
  );
}