# SchemeSetu

Next.js 14 (App Router) port of the SchemeSetu landing/matcher, with real
authentication via Supabase and a fully responsive layout.

## What's real here

- **Auth**: Supabase Auth (email + password), using `@supabase/ssr` so the
  session works correctly in Server Components, Client Components, and
  Middleware — not a mock/local-only login.
- **Protected route**: `/match` requires a logged-in user. Middleware
  redirects anonymous visitors to `/login?next=/match` and bounces logged-in
  users away from `/login` / `/signup`.
- **Email confirmation flow**: `/auth/callback` exchanges Supabase's
  confirmation code for a session, so it works whether or not you've turned
  on "Confirm email" in your Supabase project.
- **Responsive**: fluid type (`clamp()`), a single-column pill layout and
  stacked step actions under ~560/380px, and a header that condenses on
  small screens.

The scheme matching logic itself (`lib/data/schemes.js`) is still simple
rule-based filtering, same as the prototype — swap it for a real ministry
dataset / Gemini-assisted ranking later.

## 1. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **Settings → API** and copy the **Project URL** and **anon public**
   key.
3. Copy `.env.local.example` to `.env.local` and paste them in:

   ```bash
   cp .env.local.example .env.local
   ```

4. (Optional but recommended for SIH demo) In **Authentication → URL
   Configuration**, add your deployed URL (e.g.
   `https://your-app.vercel.app/**`) to Redirect URLs, alongside
   `http://localhost:3000/**` for local dev.
5. Email confirmation is on by default. For a hackathon demo where you don't
   want to wait on emails, you can turn **Confirm email** off in
   **Authentication → Providers → Email** — sign-up will then log the user
   in immediately.

## 2. Install and run

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 3. Deploy

Push to GitHub and import into Vercel (same stack you're already using for
Outfevibe/Disha Credit). Add the two `NEXT_PUBLIC_SUPABASE_*` env vars in
the Vercel project settings.

## Project structure

```
app/
  page.js              landing page
  login/page.js         login
  signup/page.js        signup
  match/page.js          protected scheme matcher
  auth/callback/route.js email-confirmation handler
  globals.css            all styling (design tokens ported from your HTML)
components/
  SiteHeader.js          auth-aware nav (server component)
  SignOutButton.js
  AuthForm.js             shared login/signup form
  SchemeMatcher.js        the 3-step form + results ledger
lib/
  supabase/client.js       browser client
  supabase/server.js       server client
  data/schemes.js          scheme dataset + matching logic
middleware.js              session refresh + route protection
```
