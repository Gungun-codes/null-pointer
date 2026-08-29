import schemesData from "./schemes.json";
import type { Scheme, FounderProfile, SchemeMatch } from "./types";

const schemes = schemesData as Scheme[];

/**
 * Four-layer eligibility filter, in the order that actually matters
 * (per research): category is checked FIRST because most of these
 * schemes are category-gated before anything else is even considered.
 *   1. Category gate      — SC / ST / woman / street-vendor / transgender
 *   2. Income ceiling      — varies per scheme, some have none
 *   3. Business stage      — some require a first-time (greenfield) venture
 *   4. Ownership stake     — 51%+ required for group/enterprise ownership
 *
 * A scheme that fails the category gate is not shown at all — it is
 * simply not relevant. A scheme that passes category but fails a later
 * layer is shown as a "partial" match with a clear warning, since that
 * information (how close you are, and what's missing) is itself useful.
 */
export function matchSchemes(profile: FounderProfile): SchemeMatch[] {
  const profileTags = new Set<string>();
  profileTags.add(profile.category);
  if (profile.gender === "female") {
    profileTags.add("woman");
    if (profile.category === "SC") profileTags.add("SC-woman");
  }
  if (profile.gender === "other") profileTags.add("transgender");

  const results: SchemeMatch[] = [];

  for (const scheme of schemes) {
    const categoryMatch = scheme.target_category.some((t) =>
      profileTags.has(t)
    );
    if (!categoryMatch) continue; // not relevant to this founder at all

    const reasons: string[] = [
      `Matches your category (${scheme.target_category.join(" / ")}).`,
    ];
    const warnings: string[] = [];
    let eligible = true;

    // Layer 2: income ceiling
    const incomeMax = scheme.eligibility.income_max;
    if (incomeMax != null) {
      if (profile.annualIncome <= incomeMax) {
        reasons.push(
          `Family income ₹${profile.annualIncome.toLocaleString(
            "en-IN"
          )} is within the ₹${incomeMax.toLocaleString("en-IN")} ceiling.`
        );
      } else {
        eligible = false;
        warnings.push(
          `Family income exceeds this scheme's ₹${incomeMax.toLocaleString(
            "en-IN"
          )} ceiling.`
        );
      }
    }

    // Layer 2b: age band, where specified — with a standard PWD age relaxation
    const PWD_AGE_RELAXATION_YEARS = 10; // common govt convention — verify per-scheme before final pitch
    const effectiveMaxAge =
      profile.isPwd && scheme.eligibility.max_age
        ? scheme.eligibility.max_age + PWD_AGE_RELAXATION_YEARS
        : scheme.eligibility.max_age;

    if (scheme.eligibility.min_age && profile.age < scheme.eligibility.min_age) {
      eligible = false;
      warnings.push(`Minimum age for this scheme is ${scheme.eligibility.min_age}.`);
    }
    if (effectiveMaxAge && profile.age > effectiveMaxAge) {
      eligible = false;
      warnings.push(`Maximum age for this scheme is ${scheme.eligibility.max_age}${profile.isPwd ? ` (${effectiveMaxAge} with standard PWD relaxation)` : ""}.`);
    } else if (profile.isPwd && scheme.eligibility.max_age) {
      reasons.push(
        `PWD age relaxation applied (up to ${effectiveMaxAge} instead of ${scheme.eligibility.max_age}) — a standard government convention, confirm with the scheme office.`
      );
    }

    // Layer 3: business stage (greenfield / first-time venture)
    if (scheme.eligibility.business_stage === "greenfield") {
      if (profile.isFirstTimeVenture) {
        reasons.push("Your venture is first-time (greenfield), as required.");
      } else {
        eligible = false;
        warnings.push(
          "This scheme is for first-time (greenfield) ventures only — it excludes scaling an existing business."
        );
      }
    }

    // Layer 4: ownership stake threshold
    const minOwnership = scheme.eligibility.min_ownership_pct;
    if (minOwnership != null) {
      if (profile.ownershipPct >= minOwnership) {
        reasons.push(
          `Your ${profile.ownershipPct}% ownership stake meets the ${minOwnership}%+ requirement.`
        );
      } else {
        eligible = false;
        warnings.push(
          `Requires ${minOwnership}%+ ownership stake by an eligible category member — you have ${profile.ownershipPct}%.`
        );
      }
    }

    if (!eligible) {
      results.push({
        scheme,
        eligible,
        matchStrength: "partial",
        reasons,
        warnings,
      });
      continue;
    }

    // Registration status — informational, doesn't block eligibility but
    // surfaces as an action item since almost every scheme needs it eventually
    if (!profile.isRegistered) {
      warnings.push(
        "Your business isn't registered yet — most schemes will require Udyam/MSME or equivalent registration before disbursement, not necessarily before applying."
      );
    }

    results.push({
      scheme,
      eligible,
      matchStrength: "strong",
      reasons,
      warnings,
    });
  }

  // Strong matches first, then partial matches
  return results.sort((a, b) =>
    a.matchStrength === b.matchStrength ? 0 : a.matchStrength === "strong" ? -1 : 1
  );
}

export function getAllSchemes(): Scheme[] {
  return schemes;
}

export function getSchemeById(id: string): Scheme | undefined {
  return schemes.find((s) => s.id === id);
}
