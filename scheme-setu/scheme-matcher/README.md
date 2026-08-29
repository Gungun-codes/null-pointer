# SchemeSetu — SIH26092 Prototype

Category-first scheme matcher with sign-in, EMI calculator, channel-partner
locator, founder news, and a founder community — for SC/ST/women/PWD/
street-vendor entrepreneurs across any business type.

## Run locally (free, no API keys needed)

```bash
npm install
npm run dev
```

Open http://localhost:3000

Works fully in **local demo mode** out of the box — sign-in and profile
save to the browser via localStorage. No real backend required to demo it.

## User flow

1. `/` — landing page
2. `/signin` — name + email (+ optional password). Works without Supabase.
3. `/recommend` — full profile form (dropdowns for business type, category,
   gender, PWD status, registration status, document type, state)
4. `/results` — every scheme the profile matches (strong or partial), as
   clickable cards
5. `/scheme/[id]` — full detail: why it matched, documents, amount, official
   apply link, "how to apply" steps, links to calculator + locator
6. `/calculator`, `/locator`, `/news`, `/community` — as before

## Optional: connect Supabase for real accounts

1. Create a free project at supabase.com
2. Run the SQL in `src/lib/supabaseClient.ts` (top comment) in the SQL editor
3. Copy `.env.example` to `.env.local` and fill in your project URL + anon key

Without these env vars, sign-in and profile storage silently stay local —
nothing breaks, judges can demo the full flow with zero setup.

## Deploy free (Vercel)

1. Push this folder to a GitHub repo
2. vercel.com -> New Project -> import repo -> Deploy
3. If using Supabase, add the two env vars in Vercel's Project Settings ->
   Environment Variables before deploying

## Known assumptions to verify before final pitch

- **PWD age relaxation**: applied a standard government convention of +10
  years on schemes with a max-age limit. Not sourced from scheme-specific
  documentation — flagged inline in the UI (`recommend.ts`).
- **NSFDC Educational Loan figures**: two conflicting figures exist across
  sources (see `data_note` on that scheme) — the more recent myScheme.gov.in
  numbers were used.
- **Channel Partner health scores**: fully simulated. Individual SCA/branch
  NPA data isn't public (confirmed during research) — disclosed on the
  Locator page.
- **News and Community content**: static demo data, clearly labeled as such
  in the UI. Real news/community infra is a disclosed Phase 2 item.

## Where to edit for your team's research findings

Update `src/lib/schemes.json` and `src/lib/partners.json` — the UI and
matching logic auto-adapt, no other code changes needed.

## Structure

```
src/
  app/
    page.tsx              landing page
    signin/                 sign in (local or Supabase)
    recommend/              Step 1: profile form
    results/                 Step 2: matched scheme list
    scheme/[id]/              full scheme detail page
    calculator/              EMI calculator
    locator/                  map + partner locator
    news/                      founder news (static demo data)
    community/                  founder community (static demo posts)
  components/
    NavBar.tsx
    MapView.tsx              Leaflet map (client-only)
  lib/
    schemes.json               scheme data
    partners.json               mock channel partner data
    types.ts
    recommend.ts                 4-layer category-first matching engine
    emi.ts                        EMI + moratorium math
    geo.ts                         distance + health-score helpers
    auth.ts                        sign-in (Supabase or local fallback)
    supabaseClient.ts               optional Supabase client + SQL schema
    profileStore.ts                 save/load profile (local or Supabase)
```
