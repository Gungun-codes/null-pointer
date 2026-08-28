export interface Scheme {
  id: string;
  name: string;
  tagline: string;
  min_amount: number;
  max_amount: number;
  interest_rate_min: number;
  interest_rate_max: number;
  moratorium_months: number;
  max_tenure_months: number;
  project_cost_covered_pct: number;
  eligibility: {
    income_max: number;
    category: string;
    purpose: string[];
  };
  documents: string[];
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

export interface RecommendInput {
  purpose: "business" | "education";
  projectCost: number;
  annualIncome: number;
}

export interface RecommendResult {
  scheme: Scheme | null;
  reason: string;
  eligible: boolean;
}
