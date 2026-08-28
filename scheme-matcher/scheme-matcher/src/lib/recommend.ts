import schemesData from "./schemes.json";
import type { Scheme, RecommendInput, RecommendResult } from "./types";

const schemes = schemesData as Scheme[];

/**
 * Rule-based scheme matching engine.
 * Deliberately deterministic (not ML) — eligibility rules are fixed
 * government criteria, so a transparent rule engine is more trustworthy
 * and auditable than a black-box model here.
 */
export function recommendScheme(input: RecommendInput): RecommendResult {
  const { purpose, projectCost, annualIncome } = input;

  // Hard eligibility gate: income ceiling applies to every scheme
  const incomeEligible = annualIncome <= 500000;
  if (!incomeEligible) {
    return {
      scheme: null,
      eligible: false,
      reason:
        "Family annual income exceeds ₹5,00,000 — this exceeds the ceiling for concessional SC credit schemes under this scheme family.",
    };
  }

  // Filter by purpose first
  const candidates = schemes.filter((s) =>
    s.eligibility.purpose.includes(purpose)
  );

  // Among purpose-matched schemes, find the one whose amount band fits the project cost
  const byAmount = candidates.find(
    (s) => projectCost >= s.min_amount && projectCost <= s.max_amount
  );

  if (byAmount) {
    return {
      scheme: byAmount,
      eligible: true,
      reason: `Project cost of ₹${projectCost.toLocaleString(
        "en-IN"
      )} falls within the ₹${byAmount.min_amount.toLocaleString(
        "en-IN"
      )}–₹${byAmount.max_amount.toLocaleString(
        "en-IN"
      )} band for ${byAmount.name}.`,
    };
  }

  // Fallback: cost exceeds every band for this purpose -> recommend closest (highest) band
  const closest = candidates.sort((a, b) => b.max_amount - a.max_amount)[0];
  if (closest) {
    return {
      scheme: closest,
      eligible: true,
      reason: `Project cost exceeds standard bands — closest available scheme shown. You may need to split funding or provide additional collateral.`,
    };
  }

  return {
    scheme: null,
    eligible: false,
    reason: "No matching scheme found for the given purpose.",
  };
}

export function getAllSchemes(): Scheme[] {
  return schemes;
}

export function getSchemeById(id: string): Scheme | undefined {
  return schemes.find((s) => s.id === id);
}
