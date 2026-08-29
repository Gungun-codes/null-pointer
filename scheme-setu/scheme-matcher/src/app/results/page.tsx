"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { matchSchemes } from "@/lib/recommend";
import { loadProfileLocal } from "@/lib/profileStore";
import type { SchemeMatch } from "@/lib/types";

export default function ResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState<SchemeMatch[] | null>(null);

  useEffect(() => {
    const profile = loadProfileLocal();
    if (!profile) {
      router.push("/recommend");
      return;
    }
    setResults(matchSchemes(profile));
  }, [router]);

  if (!results) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-[var(--color-ink)]/50">
        Matching your profile against every scheme…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Step 2
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        {results.length} scheme{results.length !== 1 ? "s" : ""} found for you
      </h1>
      <p className="mt-2 text-[var(--color-ink)]/75">
        Tap any scheme for full eligibility detail, required documents, and
        how to apply.
      </p>

      <div className="mt-8 space-y-4">
        {results.length === 0 && (
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6 text-sm text-[var(--color-ink)]/75">
            None of the schemes in our current database match your category
            yet. Try adjusting your profile.
            <Link
              href="/recommend"
              className="mt-3 block font-medium text-[var(--color-teal-700)] underline"
            >
              Edit my profile →
            </Link>
          </div>
        )}

        {results.map((m) => (
          <Link
            key={m.scheme.id}
            href={`/scheme/${m.scheme.id}`}
            className={`block rounded-2xl border p-5 transition-transform hover:scale-[1.01] ${
              m.matchStrength === "strong"
                ? "border-[var(--color-teal-500)] bg-[var(--color-paper)]"
                : "border-[var(--color-line)] bg-white/50"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-lg font-semibold text-[var(--color-teal-900)]">
                    {m.scheme.name}
                  </h2>
                  {m.scheme.gender_specific && (
                    <span className="rounded-full bg-[var(--color-amber-500)]/20 px-2 py-0.5 text-xs font-medium text-[var(--color-amber-600)]">
                      Gender-specific
                    </span>
                  )}
                </div>
                <p className="text-xs text-[var(--color-ink)]/60">
                  {m.scheme.sponsor}
                </p>
              </div>
              <span
                className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                  m.matchStrength === "strong"
                    ? "bg-[var(--color-teal-500)] text-white"
                    : "bg-[var(--color-clay)]/15 text-[var(--color-clay)]"
                }`}
              >
                {m.matchStrength === "strong" ? "Eligible" : "Partial match"}
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--color-ink)]/75">
              {m.scheme.tagline}
            </p>
            <p className="mt-3 text-sm font-medium text-[var(--color-teal-700)]">
              View full details →
            </p>
          </Link>
        ))}
      </div>

      <Link
        href="/recommend"
        className="mt-8 inline-block text-sm font-medium text-[var(--color-teal-700)] underline"
      >
        ← Edit my profile
      </Link>
    </div>
  );
}
