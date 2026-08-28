"use client";

import { useState } from "react";
import Link from "next/link";
import { recommendScheme } from "@/lib/recommend";
import type { RecommendResult } from "@/lib/types";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function RecommendPage() {
  const [purpose, setPurpose] = useState<"business" | "education">(
    "business"
  );
  const [projectCost, setProjectCost] = useState(100000);
  const [annualIncome, setAnnualIncome] = useState(300000);
  const [result, setResult] = useState<RecommendResult | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const r = recommendScheme({ purpose, projectCost, annualIncome });
    setResult(r);
    if (r.scheme && typeof window !== "undefined") {
      localStorage.setItem(
        "disha:selection",
        JSON.stringify({ schemeId: r.scheme.id, projectCost })
      );
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Step 1
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        Tell us about your project
      </h1>
      <p className="mt-2 text-[var(--color-ink)]/75">
        Three questions. We match you against every scheme&apos;s real
        eligibility rules — no guessing.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-2xl border border-[var(--color-line)] bg-white/60 p-6"
      >
        <fieldset>
          <legend className="text-sm font-medium text-[var(--color-teal-900)]">
            What is this loan for?
          </legend>
          <div className="mt-2 flex gap-3">
            {(["business", "education"] as const).map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => setPurpose(p)}
                className={`rounded-full border px-4 py-2 text-sm capitalize transition-colors ${
                  purpose === p
                    ? "border-[var(--color-teal-900)] bg-[var(--color-teal-900)] text-[var(--color-cream)]"
                    : "border-[var(--color-line)] text-[var(--color-ink)]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Estimated project / course cost
          </span>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={10000}
              max={2000000}
              step={5000}
              value={projectCost}
              onChange={(e) => setProjectCost(Number(e.target.value))}
              className="flex-1 accent-[var(--color-teal-500)]"
            />
            <span className="w-28 shrink-0 text-right font-display text-lg text-[var(--color-teal-900)]">
              {inr(projectCost)}
            </span>
          </div>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Annual family income
          </span>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={800000}
              step={5000}
              value={annualIncome}
              onChange={(e) => setAnnualIncome(Number(e.target.value))}
              className="flex-1 accent-[var(--color-teal-500)]"
            />
            <span className="w-28 shrink-0 text-right font-display text-lg text-[var(--color-teal-900)]">
              {inr(annualIncome)}
            </span>
          </div>
          {annualIncome > 500000 && (
            <p className="mt-2 text-sm text-[var(--color-clay)]">
              Above ₹5,00,000 — this exceeds the ceiling for these schemes.
            </p>
          )}
        </label>

        <button
          type="submit"
          className="w-full rounded-full bg-[var(--color-teal-900)] py-3 text-sm font-medium text-[var(--color-cream)]"
        >
          Match my scheme
        </button>
      </form>

      {result && (
        <div className="mt-8 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6">
          {result.eligible && result.scheme ? (
            <>
              <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
                Recommended
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold text-[var(--color-teal-900)]">
                {result.scheme.name}
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink)]/75">
                {result.scheme.tagline}
              </p>
              <p className="mt-4 text-sm text-[var(--color-ink)]/85">
                {result.reason}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-[var(--color-ink)]/60">Interest</dt>
                  <dd className="font-display text-lg text-[var(--color-teal-900)]">
                    {result.scheme.interest_rate_min}–
                    {result.scheme.interest_rate_max}%
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink)]/60">Moratorium</dt>
                  <dd className="font-display text-lg text-[var(--color-teal-900)]">
                    {result.scheme.moratorium_months} mo
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink)]/60">Max tenure</dt>
                  <dd className="font-display text-lg text-[var(--color-teal-900)]">
                    {result.scheme.max_tenure_months} mo
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink)]/60">Cost covered</dt>
                  <dd className="font-display text-lg text-[var(--color-teal-900)]">
                    up to {result.scheme.project_cost_covered_pct}%
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="text-sm font-medium text-[var(--color-teal-900)]">
                  Documents you&apos;ll need
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {result.scheme.documents.map((d) => (
                    <li
                      key={d}
                      className="rounded-full border border-[var(--color-line)] bg-white px-3 py-1 text-xs text-[var(--color-ink)]/80"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/calculator"
                className="mt-6 inline-block rounded-full bg-[var(--color-amber-500)] px-6 py-3 text-sm font-medium text-[var(--color-teal-900)]"
              >
                Calculate my EMI →
              </Link>
            </>
          ) : (
            <>
              <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-clay)]">
                Not eligible
              </p>
              <p className="mt-2 text-[var(--color-ink)]/85">
                {result.reason}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
