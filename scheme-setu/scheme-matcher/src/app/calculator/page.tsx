"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { calculateEmi } from "@/lib/emi";
import { getAllSchemes, getSchemeById } from "@/lib/recommend";
import type { Scheme } from "@/lib/types";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function CalculatorPage() {
  // Only schemes that behave like a standard EMI loan belong here —
  // SMILE (non-loan) and PM SVANidhi (tranched, not amortized) are excluded.
  const schemes = getAllSchemes().filter(
    (s) => s.is_loan !== false && !s.tranched && s.max_amount > 0
  );
  const [schemeId, setSchemeId] = useState<string>(schemes[0].id);
  const [scheme, setScheme] = useState<Scheme>(schemes[0]);
  const [amount, setAmount] = useState(schemes[0].min_amount);
  const [rate, setRate] = useState(schemes[0].interest_rate_min);
  const [tenure, setTenure] = useState(schemes[0].max_tenure_months);

  // Pick up selection carried over from the Recommend step
  useEffect(() => {
    const raw =
      typeof window !== "undefined"
        ? localStorage.getItem("disha:selection")
        : null;
    if (raw) {
      const { schemeId: sid, projectCost } = JSON.parse(raw);
      const s = getSchemeById(sid);
      const isCalculable = s && s.is_loan !== false && !s.tranched && s.max_amount > 0;
      if (isCalculable && s) {
        setSchemeId(s.id);
        setScheme(s);
        setAmount(Math.min(projectCost, s.max_amount));
        setRate(s.interest_rate_min);
        setTenure(s.max_tenure_months);
      }
    }
  }, []);

  function onSchemeChange(id: string) {
    const s = getSchemeById(id);
    if (!s) return;
    setSchemeId(id);
    setScheme(s);
    setAmount(Math.min(amount, s.max_amount));
    setRate(s.interest_rate_min);
    setTenure(s.max_tenure_months);
  }

  const result = useMemo(
    () =>
      calculateEmi({
        principal: amount,
        annualRatePct: rate,
        tenureMonths: tenure,
        moratoriumMonths: scheme.moratorium_months,
      }),
    [amount, rate, tenure, scheme]
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Step 2
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        Know your real EMI
      </h1>
      <p className="mt-2 text-[var(--color-ink)]/75">
        Moratorium months accrue interest but no EMI — repayment only starts
        after that window.
      </p>

      <div className="mt-8 rounded-2xl border border-[var(--color-line)] bg-white/60 p-6">
        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Scheme
          </span>
          <select
            value={schemeId}
            onChange={(e) => onSchemeChange(e.target.value)}
            className="mt-2 w-full rounded-lg border border-[var(--color-line)] bg-white p-3 text-sm"
          >
            {schemes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <label className="mt-5 block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Loan amount
          </span>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={scheme.min_amount}
              max={scheme.max_amount}
              step={5000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="flex-1 accent-[var(--color-teal-500)]"
            />
            <span className="w-28 shrink-0 text-right font-display text-lg text-[var(--color-teal-900)]">
              {inr(amount)}
            </span>
          </div>
        </label>

        <label className="mt-5 block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Interest rate ({scheme.interest_rate_min}%–
            {scheme.interest_rate_max}% for this scheme)
          </span>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={scheme.interest_rate_min}
              max={scheme.interest_rate_max}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="flex-1 accent-[var(--color-teal-500)]"
            />
            <span className="w-16 shrink-0 text-right font-display text-lg text-[var(--color-teal-900)]">
              {rate.toFixed(1)}%
            </span>
          </div>
        </label>

        <label className="mt-5 block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Tenure (up to {scheme.max_tenure_months} months)
          </span>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={scheme.moratorium_months + 6}
              max={scheme.max_tenure_months}
              step={1}
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="flex-1 accent-[var(--color-teal-500)]"
            />
            <span className="w-24 shrink-0 text-right font-display text-lg text-[var(--color-teal-900)]">
              {tenure} mo
            </span>
          </div>
        </label>
      </div>

      {/* Results */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-teal-900)] p-5">
          <p className="text-xs uppercase tracking-widest text-[var(--color-cream)]/70">
            Monthly EMI
          </p>
          <p className="font-display mt-1 text-2xl font-semibold text-[var(--color-cream)]">
            {inr(result.monthlyEmi)}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--color-line)] bg-white/60 p-5">
          <p className="text-xs uppercase tracking-widest text-[var(--color-ink)]/60">
            Interest during moratorium
          </p>
          <p className="font-display mt-1 text-2xl font-semibold text-[var(--color-teal-900)]">
            {inr(result.moratoriumInterestAccrued)}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--color-line)] bg-white/60 p-5">
          <p className="text-xs uppercase tracking-widest text-[var(--color-ink)]/60">
            Total payable
          </p>
          <p className="font-display mt-1 text-2xl font-semibold text-[var(--color-teal-900)]">
            {inr(result.totalPayable)}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-[var(--color-line)] bg-white/60 p-5">
        <p className="text-sm font-medium text-[var(--color-teal-900)]">
          Outstanding balance over time
        </p>
        <div className="mt-2 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={result.schedule}>
              <defs>
                <linearGradient id="bal" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--color-teal-500)"
                    stopOpacity={0.5}
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--color-teal-500)"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11 }}
                label={{ value: "Month", position: "insideBottom", offset: -3, fontSize: 11 }}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
              />
              <Tooltip formatter={(v) => inr(Number(v))} />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="var(--color-teal-700)"
                fill="url(#bal)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-xs text-[var(--color-ink)]/60">
          First {scheme.moratorium_months} months: moratorium (interest
          accrues, no EMI due). Balance then reduces as EMIs are paid.
        </p>
      </div>

      <Link
        href="/locator"
        className="mt-8 inline-block rounded-full bg-[var(--color-amber-500)] px-6 py-3 text-sm font-medium text-[var(--color-teal-900)]"
      >
        Find my nearest channel partner →
      </Link>
    </div>
  );
}
