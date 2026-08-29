export interface SchemeEligibility {
  income_max: number | null;
  min_age?: number;
  max_age?: number;
  business_stage: "greenfield" | null;
  min_ownership_pct: number | null;
  note: string;
}

export interface Scheme {
  id: string;
  name: string;
  sponsor: string;
  tagline: string;
  target_category: string[];
  gender_specific: boolean;
  min_amount: number;
  max_amount: number;
  interest_rate_min: number;
  interest_rate_max: number;
  moratorium_months: number;
  max_tenure_months: number;
  project_cost_covered_pct: number;
  eligibility: SchemeEligibility;
  documents: string[];
  how_to_apply: string[];
  apply_url: string;
  is_loan?: boolean;
  tranched?: boolean;
  state_dependent?: boolean;
  data_note?: string;
}

export interface Partner {
  id: string;
  name: string;
  type: "SCA" | "PSB" | "RRB" | "NBFC-MFI";
  lat: number;
  lng: number;
  city: string;
  handles_schemes: string[];
  health_score: number;
}

export type CategoryTag =
  | "SC"
  | "ST"
  | "OBC"
  | "general"
  | "minority"
  | "street-vendor"
  | "transgender";

export interface FounderProfile {
  name: string;
  companyName: string;
  businessType: string; // dropdown: e-commerce, D2C, B2B, SaaS, etc.
  sector: string; // free text — what the business actually does
  targetAudience: string;
  gender: "male" | "female" | "other";
  category: CategoryTag;
  isPwd: boolean;
  isRegistered: boolean;
  documentType: string; // Udyam/MSME, GST, Shop Act, None yet
  isFirstTimeVenture: boolean;
  ownershipPct: number;
  state: string;
  country: string;
  contactNumber: string;
  annualIncome: number;
  age: number;
  lat?: number;
  lng?: number;
}

export interface SchemeMatch {
  scheme: Scheme;
  eligible: boolean;
  matchStrength: "strong" | "partial";
  reasons: string[];
  warnings: string[];
}
