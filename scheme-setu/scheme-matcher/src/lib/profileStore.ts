import { supabase, isSupabaseConfigured } from "./supabaseClient";
import type { FounderProfile } from "./types";

const LOCAL_KEY = "schemesetu:profile";

export function saveProfileLocal(profile: FounderProfile) {
  if (typeof window !== "undefined") {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(profile));
  }
}

export function loadProfileLocal(): FounderProfile | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(LOCAL_KEY);
  return raw ? JSON.parse(raw) : null;
}

/**
 * Saves to Supabase `profiles` table when a project is configured
 * (see supabaseClient.ts for the schema + env vars needed), and always
 * mirrors to localStorage so the app keeps working in local demo mode
 * for the hackathon even without a live Supabase project.
 */
export async function persistProfile(
  profile: FounderProfile,
  userId?: string
) {
  saveProfileLocal(profile);
  if (isSupabaseConfigured && supabase && userId) {
    await supabase.from("profiles").upsert({
      user_id: userId,
      name: profile.name,
      company_name: profile.companyName,
      sector: profile.sector,
      target_audience: profile.targetAudience,
      gender: profile.gender,
      category: profile.category,
      is_first_time_venture: profile.isFirstTimeVenture,
      ownership_pct: profile.ownershipPct,
      state: profile.state,
      country: profile.country,
      contact_number: profile.contactNumber,
      annual_income: profile.annualIncome,
      age: profile.age,
    });
  }
}
