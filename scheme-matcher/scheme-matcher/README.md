# Disha Credit — SIH26092 Prototype

Smart Credit Scheme Matcher & Channel Partner Locator for SC entrepreneurs and students.

## Run locally (free, no API keys needed)

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy free (for the hackathon demo link)

1. Push this folder to a GitHub repo
2. Go to vercel.com -> New Project -> import the repo -> Deploy
   (auto-detects Next.js, zero config needed)

## What's real vs simulated

- **Scheme rules** (`src/lib/schemes.json`) - taken from the actual PS brief:
  Micro Finance (up to Rs 1.4L), Term Loan (Rs 1.4L-50L), Educational Loan,
  all with 6.5-15% rates and 3-12 month moratorium windows.
- **EMI math** (`src/lib/emi.ts`) - real reducing-balance formula, real
  moratorium interest accrual logic.
- **Distance calculation** (`src/lib/geo.ts`) - real Haversine formula, no
  paid API needed.
- **Map tiles** - free OpenStreetMap, no Google Maps billing required.
- **Channel Partner list & health scores** (`src/lib/partners.json`) - MOCKED
  for the prototype. In production this maps to NBCFDC's Channel Partner
  registry and real-time MIS/NPA data. This is called out directly in the
  Locator page UI so judges see it's an intentional, disclosed scope cut.

## Where to edit for your team's research findings

If your teammates come back with real scheme numbers/documents/partner
lists, update:
- `src/lib/schemes.json`
- `src/lib/partners.json`

The UI and logic auto-adapt - no code changes needed elsewhere.

## Structure

```
src/
  app/
    page.tsx           landing page
    recommend/          Module 1: scheme matching form
    calculator/         Module 2: EMI calculator
    locator/             Module 3: map + partner locator
  components/
    NavBar.tsx
    MapView.tsx         Leaflet map (client-only)
  lib/
    schemes.json        scheme data
    partners.json        mock channel partner data
    types.ts
    recommend.ts         rule-based matching engine
    emi.ts                EMI + moratorium math
    geo.ts                 distance + health-score helpers
```

## Next steps if you have extra time

- Free-text project description -> Gemini API -> auto-classify purpose
  (nice-to-have AI layer on top of the rule engine, not required for demo)
- Hindi/English toggle (static i18n strings)
- Voice input on the recommend form
