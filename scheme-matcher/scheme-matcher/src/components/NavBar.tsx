"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/recommend", label: "Find scheme" },
  { href: "/calculator", label: "EMI calculator" },
  { href: "/locator", label: "Nearest partner" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-cream)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold text-[var(--color-teal-900)]">
            दिशा
          </span>
          <span className="text-sm text-[var(--color-ink)]/70">
            Disha Credit
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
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
        </nav>
      </div>
    </header>
  );
}
