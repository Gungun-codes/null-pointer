"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getLocalUser } from "@/lib/auth";
import { persistProfile, loadProfileLocal } from "@/lib/profileStore";
import type { FounderProfile, CategoryTag } from "@/lib/types";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const businessTypes = [
  "E-commerce",
  "D2C (Direct-to-Consumer)",
  "B2B (Business-to-Business)",
  "B2C Services",
  "SaaS / Tech Product",
  "Manufacturing",
  "Retail / Trading",
  "Agri-allied",
  "Education",
  "Other",
];

const documentTypes = [
  "Udyam / MSME registration",
  "GST registration",
  "Shop & Establishment Act license",
  "Certificate of Vending (street vendor)",
  "Not registered yet",
];

const indianStates = [
  "Andhra Pradesh", "Bihar", "Delhi", "Gujarat", "Haryana", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Punjab", "Rajasthan",
  "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal", "Other",
];

const categories: CategoryTag[] = [
  "SC", "ST", "OBC", "minority", "street-vendor", "transgender", "general",
];

const emptyProfile: FounderProfile = {
  name: "",
  companyName: "",
  businessType: businessTypes[0],
  sector: "",
  targetAudience: "",
  gender: "male",
  category: "general",
  isPwd: false,
  isRegistered: false,
  documentType: documentTypes[4],
  isFirstTimeVenture: true,
  ownershipPct: 100,
  state: indianStates[0],
  country: "India",
  contactNumber: "",
  annualIncome: 200000,
  age: 25,
};

export default function RecommendPage() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [profile, setProfile] = useState<FounderProfile>(emptyProfile);
  const [submitting, setSubmitting] = useState(false);
  const [locStatus, setLocStatus] = useState<"idle" | "granted">("idle");

  useEffect(() => {
    const user = getLocalUser();
    if (!user) {
      router.push("/signin");
      return;
    }
    const saved = loadProfileLocal();
    setProfile((p) => ({
      ...p,
      ...(saved ?? {}),
      name: saved?.name || user.name,
    }));
    setCheckingAuth(false);
  }, [router]);

  function update<K extends keyof FounderProfile>(
    key: K,
    value: FounderProfile[K]
  ) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  function markLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      update("lat", pos.coords.latitude);
      update("lng", pos.coords.longitude);
      setLocStatus("granted");
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await persistProfile(profile);
    setSubmitting(false);
    router.push("/results");
  }

  if (checkingAuth) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-[var(--color-ink)]/50">
        Checking your session…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Step 1
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        Tell us about you and your venture
      </h1>
      <p className="mt-2 text-[var(--color-ink)]/75">
        Every field maps to a real eligibility rule — the more accurate, the
        sharper your match.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-2xl border border-[var(--color-line)] bg-white/60 p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Your name
            </span>
            <input
              required
              value={profile.name}
              onChange={(e) => update("name", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Company / venture name
            </span>
            <input
              required
              value={profile.companyName}
              onChange={(e) => update("companyName", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
              placeholder="Outfevibe"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Business type
            </span>
            <select
              value={profile.businessType}
              onChange={(e) => update("businessType", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            >
              {businessTypes.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              State
            </span>
            <select
              value={profile.state}
              onChange={(e) => update("state", e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            >
              {indianStates.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            What does your business do?
          </span>
          <textarea
            required
            value={profile.sector}
            onChange={(e) => update("sector", e.target.value)}
            rows={2}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            placeholder="AI-powered fashion discovery for Gen Z shoppers in India"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Who is your target audience?
          </span>
          <input
            value={profile.targetAudience}
            onChange={(e) => update("targetAudience", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            placeholder="Gen Z, unisex, tier-2 cities"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Gender
            </span>
            <select
              value={profile.gender}
              onChange={(e) => update("gender", e.target.value as FounderProfile["gender"])}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Category
            </span>
            <select
              value={profile.category}
              onChange={(e) => update("category", e.target.value as CategoryTag)}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Age
            </span>
            <input
              type="number"
              min={18}
              max={80}
              required
              value={profile.age}
              onChange={(e) => update("age", Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Person with disability (PWD)?
            </span>
            <select
              value={profile.isPwd ? "yes" : "no"}
              onChange={(e) => update("isPwd", e.target.value === "yes")}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            >
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Is your business registered?
            </span>
            <select
              value={profile.isRegistered ? "yes" : "no"}
              onChange={(e) => update("isRegistered", e.target.value === "yes")}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            >
              <option value="no">Not yet</option>
              <option value="yes">Yes</option>
            </select>
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Document you hold
          </span>
          <select
            value={profile.documentType}
            onChange={(e) => update("documentType", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
          >
            {documentTypes.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={markLocation}
            className="rounded-full border border-[var(--color-teal-900)] px-4 py-2 text-sm font-medium text-[var(--color-teal-900)]"
          >
            {locStatus === "granted" ? "Location marked ✓" : "Mark my location (optional)"}
          </button>
          <span className="text-xs text-[var(--color-ink)]/50">
            Used later to find your nearest channel partner
          </span>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Contact number
          </span>
          <input
            required
            type="tel"
            value={profile.contactNumber}
            onChange={(e) => update("contactNumber", e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            placeholder="98XXXXXXXX"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-[var(--color-teal-900)]">
            Annual family income: {inr(profile.annualIncome)}
          </span>
          <input
            type="range"
            min={0}
            max={1200000}
            step={5000}
            value={profile.annualIncome}
            onChange={(e) => update("annualIncome", Number(e.target.value))}
            className="mt-2 w-full accent-[var(--color-teal-500)]"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Is this your first venture?
            </span>
            <select
              value={profile.isFirstTimeVenture ? "yes" : "no"}
              onChange={(e) => update("isFirstTimeVenture", e.target.value === "yes")}
              className="mt-1.5 w-full rounded-lg border border-[var(--color-line)] bg-white p-2.5 text-sm"
            >
              <option value="yes">Yes, first-time (greenfield)</option>
              <option value="no">No, scaling an existing business</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-[var(--color-teal-900)]">
              Your ownership stake: {profile.ownershipPct}%
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={profile.ownershipPct}
              onChange={(e) => update("ownershipPct", Number(e.target.value))}
              className="mt-2 w-full accent-[var(--color-teal-500)]"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-[var(--color-teal-900)] py-3 text-sm font-medium text-[var(--color-cream)] disabled:opacity-60"
        >
          {submitting ? "Saving…" : "Find my schemes →"}
        </button>
      </form>
    </div>
  );
}
