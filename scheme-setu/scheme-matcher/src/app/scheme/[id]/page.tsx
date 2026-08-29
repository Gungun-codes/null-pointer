"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getSchemeById, matchSchemes } from "@/lib/recommend";
import { loadProfileLocal } from "@/lib/profileStore";
import type { SchemeMatch } from "@/lib/types";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function SchemeDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const scheme = getSchemeById(params.id);
  const [match, setMatch] = useState<SchemeMatch | null>(null);

  useEffect(() => {
    const profile = loadProfileLocal();
    if (profile && scheme) {
      const all = matchSchemes(profile);
      setMatch(all.find((m) => m.scheme.id === scheme.id) ?? null);
    }
  }, [scheme]);

  if (!scheme) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-[var(--color-ink)]/70">Scheme not found.</p>
        <Link href="/results" className="mt-4 inline-block underline">
          ← Back to results
        </Link>
      </div>
    );
  }

  function goToCalculator() {
    if (scheme && scheme.is_loan !== false && !scheme.tranched && scheme.max_amount > 0) {
      localStorage.setItem(
        "disha:selection",
        JSON.stringify({ schemeId: scheme.id, projectCost: scheme.max_amount })
      );
    }
    router.push("/calculator");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/results"
        className="text-sm font-medium text-[var(--color-teal-700)] underline"
      >
        ← Back to results
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <h1 className="font-display text-3xl font-semibold text-[var(--color-teal-900)]">
          {scheme.name}
        </h1>
        {scheme.gender_specific && (
          <span className="rounded-full bg-[var(--color-amber-500)]/20 px-2.5 py-1 text-xs font-medium text-[var(--color-amber-600)]">
            Gender-specific
          </span>
        )}
        {match && (
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
              match.matchStrength === "strong"
                ? "bg-[var(--color-teal-500)] text-white"
                : "bg-[var(--color-clay)]/15 text-[var(--color-clay)]"
            }`}
          >
            {match.matchStrength === "strong" ? "You're eligible" : "Partial match"}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-[var(--color-ink)]/60">{scheme.sponsor}</p>
      <p className="mt-3 text-[var(--color-ink)]/80">{scheme.tagline}</p>

      {match && (match.reasons.length > 0 || match.warnings.length > 0) && (
        <div className="mt-5 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-5">
          <p className="text-sm font-medium text-[var(--color-teal-900)]">
            Why this matched your profile
          </p>
          <ul className="mt-2 space-y-1">
            {match.reasons.map((r) => (
              <li key={r} className="text-sm text-[var(--color-teal-700)]">✓ {r}</li>
            ))}
            {match.warnings.map((w) => (
              <li key={w} className="text-sm text-[var(--color-clay)]">⚠ {w}</li>
            ))}
          </ul>
        </div>
      )}

      {scheme.is_loan !== false && scheme.max_amount > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-[var(--color-line)] bg-white/60 p-5 sm:grid-cols-4">
          <div>
            <p className="text-xs text-[var(--color-ink)]/60">Amount</p>
            <p className="font-display text-lg text-[var(--color-teal-900)]">
              {inr(scheme.min_amount)}–{inr(scheme.max_amount)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--color-ink)]/60">Interest</p>
            <p className="font-display text-lg text-[var(--color-teal-900)]">
              {scheme.interest_rate_min}–{scheme.interest_rate_max}%
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--color-ink)]/60">Moratorium</p>
            <p className="font-display text-lg text-[var(--color-teal-900)]">
              {scheme.moratorium_months} mo
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--color-ink)]/60">Cost covered</p>
            <p className="font-display text-lg text-[var(--color-teal-900)]">
              up to {scheme.project_cost_covered_pct}%
            </p>
          </div>
        </div>
      )}

      <div className="mt-6">
        <h2 className="font-display text-lg font-semibold text-[var(--color-teal-900)]">
          Documents required
        </h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {scheme.documents.map((d) => (
            <li
              key={d}
              className="rounded-full border border-[var(--color-line)] bg-white px-3 py-1.5 text-sm text-[var(--color-ink)]/80"
            >
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="font-display text-lg font-semibold text-[var(--color-teal-900)]">
          How to apply
        </h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-[var(--color-ink)]/80">
          {scheme.how_to_apply.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="mt-6 rounded-2xl border border-[var(--color-line)] bg-white/40 p-5 text-sm text-[var(--color-ink)]/70">
        <p className="font-medium text-[var(--color-teal-900)]">Eligibility note</p>
        <p className="mt-1">{scheme.eligibility.note}</p>
        {scheme.data_note && (
          <p className="mt-2 text-xs italic text-[var(--color-ink)]/50">
            {scheme.data_note}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={scheme.apply_url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[var(--color-teal-900)] px-6 py-3 text-sm font-medium text-[var(--color-cream)]"
        >
          Apply on official site →
        </a>
        {scheme.is_loan !== false && !scheme.tranched && scheme.max_amount > 0 && (
          <button
            onClick={goToCalculator}
            className="rounded-full border border-[var(--color-teal-900)] px-6 py-3 text-sm font-medium text-[var(--color-teal-900)]"
          >
            Calculate my EMI
          </button>
        )}
        <Link
          href="/locator"
          className="rounded-full border border-[var(--color-teal-900)] px-6 py-3 text-sm font-medium text-[var(--color-teal-900)]"
        >
          Find nearest partner
        </Link>
      </div>
    </div>
  );
}
