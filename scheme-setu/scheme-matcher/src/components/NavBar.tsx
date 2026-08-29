"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getLocalUser, signOut, type LocalUser } from "@/lib/auth";

const links = [
  { href: "/recommend", label: "Find scheme" },
  { href: "/calculator", label: "EMI calculator" },
  { href: "/locator", label: "Nearest partner" },
  { href: "/news", label: "News" },
  { href: "/community", label: "Community" },
];

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<LocalUser | null>(null);

  useEffect(() => {
    setUser(getLocalUser());
  }, [pathname]);

  async function handleSignOut() {
    await signOut();
    setUser(null);
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-cream)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold text-[var(--color-teal-900)]">
            SchemeSetu
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-sm">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  active
                    ? "bg-[var(--color-teal-900)] text-[var(--color-cream)]"
                    : "text-[var(--color-teal-900)] hover:bg-[var(--color-paper)]"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          {user ? (
            <button
              onClick={handleSignOut}
              className="ml-1 rounded-full border border-[var(--color-line)] px-3 py-1.5 text-[var(--color-ink)]/70"
            >
              Sign out
            </button>
          ) : (
            <Link
              href="/signin"
              className="ml-1 rounded-full border border-[var(--color-teal-900)] px-3 py-1.5 font-medium text-[var(--color-teal-900)]"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
