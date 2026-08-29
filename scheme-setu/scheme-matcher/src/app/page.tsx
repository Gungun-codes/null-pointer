import Link from "next/link";

const businessTypes = [
  { label: "E-commerce", note: "Online retail & marketplaces" },
  { label: "D2C", note: "Direct-to-consumer brands" },
  { label: "B2B", note: "Business-to-business ventures" },
  { label: "SaaS / Tech", note: "Software & digital products" },
  { label: "Manufacturing", note: "Production & processing units" },
  { label: "Services", note: "Agencies, consulting, local services" },
  { label: "Retail / Trading", note: "Shops, distribution, trading" },
  { label: "Agri-allied", note: "Farming, food processing, allied trades" },
];

const whyUs = [
  {
    title: "You don't have time to research schemes",
    body: "You're building. SchemeSetu turns a scattered, jargon-heavy search across ministry portals into a two-minute form.",
  },
  {
    title: "Eligibility, explained in plain language",
    body: "No more guessing what \"51% ownership stake\" or \"greenfield venture\" means for your specific case — every rule is translated to your profile.",
  },
  {
    title: "One profile, every scheme you qualify for",
    body: "Category, gender, disability status, income, registration — the same details, checked against every scheme's real criteria at once.",
  },
];

const steps = [
  { n: "1", title: "Sign in & build your profile", body: "Name, venture, category, gender, income, documents — one form." },
  { n: "2", title: "See every scheme you qualify for", body: "Category-first rule engine — shows exactly why each scheme matches." },
  { n: "3", title: "Open any scheme for full detail", body: "Eligibility reasoning, required documents, amount, and how to apply." },
  { n: "4", title: "Find who can disburse it", body: "Nearest Channel Partner authorised for that exact scheme." },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper)]">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-amber-600)]">
            For Founders Who Don&apos;t Have Time to Chase Schemes
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-semibold leading-[1.1] text-[var(--color-teal-900)] sm:text-6xl">
            You&apos;re building. Let SchemeSetu find your funding.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-ink)]/80">
            Government credit schemes exist for SC, ST, women, PWD, and
            street-vendor entrepreneurs across every kind of business —
            e-commerce, D2C, B2B, services. Each scheme has its own
            eligibility rules and paperwork, buried in bureaucratic language.
            Fill your profile once. SchemeSetu tells you exactly which
            schemes fit, what documents you need, and where to apply.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/signin"
              className="rounded-full bg-[var(--color-teal-900)] px-7 py-3.5 text-sm font-medium text-[var(--color-cream)] transition-transform hover:scale-[1.02]"
            >
              Find my schemes →
            </Link>
            <a
              href="#how"
              className="rounded-full border border-[var(--color-teal-900)] px-7 py-3.5 text-sm font-medium text-[var(--color-teal-900)]"
            >
              How it works
            </a>
          </div>

          <div className="mt-14 flex max-w-md items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-cream)] p-5">
            <div className="font-display text-3xl font-semibold text-[var(--color-teal-500)]">
              90%
            </div>
            <p className="text-sm leading-snug text-[var(--color-ink)]/75">
              of your project cost can be covered under NSFDC schemes at
              4–6% concessional interest, for eligible SC applicants.
            </p>
          </div>
        </div>
      </section>

      {/* Who is this for */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-teal-900)]">
          Built for every kind of founder
        </h2>
        <p className="mt-2 max-w-xl text-[var(--color-ink)]/70">
          Whatever you&apos;re building, there&apos;s likely a scheme for it —
          you just haven&apos;t found it yet.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {businessTypes.map((b) => (
            <div
              key={b.label}
              className="rounded-2xl border border-[var(--color-line)] bg-white/50 p-5"
            >
              <p className="font-display text-base font-semibold text-[var(--color-teal-900)]">
                {b.label}
              </p>
              <p className="mt-1 text-xs text-[var(--color-ink)]/60">
                {b.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="border-y border-[var(--color-line)] bg-[var(--color-paper)] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-teal-900)]">
            Why founders use SchemeSetu
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {whyUs.map((w) => (
              <div key={w.title}>
                <h3 className="font-display text-lg font-semibold text-[var(--color-teal-900)]">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]/70">
                  {w.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-teal-900)]">
          One profile. Every scheme you qualify for.
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-[var(--color-line)] bg-white/60 p-6"
            >
              <span className="font-display text-sm text-[var(--color-amber-600)]">
                {s.n}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[var(--color-teal-900)]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-ink)]/75">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Beyond schemes */}
      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-teal-900)]">
          A place for founders, not just a form
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--color-teal-900)]">
              Founder news
            </h3>
            <p className="mt-2 text-sm text-[var(--color-ink)]/75">
              Scheme updates and policy changes that affect your funding —
              without digging through ministry PDFs.
            </p>
            <Link
              href="/news"
              className="mt-3 inline-block text-sm font-medium text-[var(--color-teal-700)] underline"
            >
              See news →
            </Link>
          </div>
          <div className="rounded-2xl border border-[var(--color-line)] bg-white/40 p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--color-teal-900)]">
              Founder community
            </h3>
            <p className="mt-2 text-sm text-[var(--color-ink)]/75">
              Find co-founders, ask questions, share scheme tips with other
              founders on the same path.
            </p>
            <Link
              href="/community"
              className="mt-3 inline-block text-sm font-medium text-[var(--color-teal-700)] underline"
            >
              Visit community →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-line)] bg-[var(--color-teal-900)] py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-cream)] sm:text-3xl">
            Confusion shouldn&apos;t delay a disbursement.
          </h2>
          <Link
            href="/signin"
            className="mt-6 inline-block rounded-full bg-[var(--color-amber-500)] px-7 py-3.5 text-sm font-medium text-[var(--color-teal-900)]"
          >
            Start now — takes 2 minutes
          </Link>
        </div>
      </section>
    </div>
  );
}
