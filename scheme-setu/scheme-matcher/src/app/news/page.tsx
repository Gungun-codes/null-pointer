const newsItems = [
  {
    title: "Union Budget allocations for SC/ST entrepreneurship schemes",
    source: "PIB / Ministry of Social Justice & Empowerment",
    summary:
      "Government continues to expand concessional credit outlay for SC entrepreneurs through NSFDC and state channelizing agencies.",
    tag: "Policy",
  },
  {
    title: "PM-SURAJ portal beneficiary numbers under review",
    source: "Parliamentary Standing Committee",
    summary:
      "A committee review flagged declining beneficiary numbers in 2025-26, renewing focus on discovery and awareness gaps ahead of disbursement.",
    tag: "Policy",
  },
  {
    title: "Common Service Centres cross 5 lakh mark nationally",
    source: "MeitY / Digital India",
    summary:
      "India's last-mile digital access network — over 5 lakh CSCs — continues to expand banking correspondent services into rural and semi-urban areas.",
    tag: "Ecosystem",
  },
  {
    title: "Stand-Up India portal sees renewed push for greenfield ventures",
    source: "SIDBI",
    summary:
      "SIDBI continues to work with scheduled commercial banks to streamline first-time SC/ST/women entrepreneur loan approvals.",
    tag: "Scheme update",
  },
  {
    title: "State MSME departments update SC/ST ownership subsidy windows",
    source: "State MSME Departments",
    summary:
      "Several states have refreshed application windows for SC/ST-owned MSME capital and interest subsidies — check your state DIC for current dates.",
    tag: "Scheme update",
  },
];

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Stay informed
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        Founder news
      </h1>
      <p className="mt-2 text-[var(--color-ink)]/75">
        Scheme updates, policy shifts, and ecosystem news relevant to
        marginalized entrepreneurs — curated in one place.
      </p>

      <div className="mt-8 space-y-4">
        {newsItems.map((n) => (
          <article
            key={n.title}
            className="rounded-2xl border border-[var(--color-line)] bg-white/60 p-5"
          >
            <span className="rounded-full bg-[var(--color-teal-900)]/10 px-2.5 py-1 text-xs font-medium text-[var(--color-teal-900)]">
              {n.tag}
            </span>
            <h2 className="font-display mt-2 text-lg font-semibold text-[var(--color-teal-900)]">
              {n.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-ink)]/75">
              {n.summary}
            </p>
            <p className="mt-2 text-xs text-[var(--color-ink)]/50">
              {n.source}
            </p>
          </article>
        ))}
      </div>

      <p className="mt-8 text-xs text-[var(--color-ink)]/50">
        These items are curated manually for this prototype demo. In
        production this would pull from a live news/scheme-update API and
        official ministry RSS feeds.
      </p>
    </div>
  );
}
