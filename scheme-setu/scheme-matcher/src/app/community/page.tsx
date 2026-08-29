const posts = [
  {
    name: "Priya Meena",
    venture: "Founder, EcoWeave Textiles",
    initials: "PM",
    time: "2h ago",
    body: "Just got approved for the NSFDC Term Loan after 3 weeks — the biggest tip: get your caste certificate and project report notarized together, saves a follow-up trip to the SCA office.",
    tag: "Scheme tips",
    likes: 24,
  },
  {
    name: "Arjun Valmiki",
    venture: "Co-founder, FarmLink Logistics",
    initials: "AV",
    time: "5h ago",
    body: "Looking for a technical co-founder who knows React Native — building a last-mile delivery app for agri-allied SC entrepreneurs in MP. DM if interested!",
    tag: "Co-founder search",
    likes: 11,
  },
  {
    name: "Kavita Devi",
    venture: "Founder, Kavita's Kitchen (PM SVANidhi beneficiary)",
    initials: "KD",
    time: "1d ago",
    body: "Tranche 2 of PM SVANidhi came through today! Repay Tranche 1 on time, even a few days early — it really does speed up the next disbursement.",
    tag: "Success story",
    likes: 58,
  },
  {
    name: "Rahul Nat",
    venture: "Founder, Nat Handicrafts Export",
    initials: "RN",
    time: "2d ago",
    body: "Anyone else find the Stand-Up India 51% ownership rule confusing for a two-founder setup? Happy to share how we structured our shareholding to qualify.",
    tag: "Question",
    likes: 9,
  },
];

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
        Founder Community
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-[var(--color-teal-900)]">
        Founders helping founders
      </h1>
      <p className="mt-2 text-[var(--color-ink)]/75">
        Real questions, scheme tips, and co-founder search from entrepreneurs
        walking the same path.
      </p>

      <div className="mt-8 space-y-4">
        {posts.map((p) => (
          <article
            key={p.name}
            className="rounded-2xl border border-[var(--color-line)] bg-white/60 p-5"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-teal-900)] text-sm font-medium text-[var(--color-cream)]">
                {p.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="font-medium text-[var(--color-teal-900)]">
                    {p.name}
                  </p>
                  <span className="text-xs text-[var(--color-ink)]/50">
                    {p.time}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-ink)]/60">
                  {p.venture}
                </p>
                <p className="mt-2 text-sm text-[var(--color-ink)]/85">
                  {p.body}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="rounded-full bg-[var(--color-teal-900)]/10 px-2.5 py-1 text-xs font-medium text-[var(--color-teal-900)]">
                    {p.tag}
                  </span>
                  <span className="text-xs text-[var(--color-ink)]/50">
                    ♡ {p.likes}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-xs text-[var(--color-ink)]/50">
        These posts are illustrative demo content showing the intended
        community experience. Real posting, moderation, and co-founder
        matching are planned for Phase 2 after the hackathon.
      </p>
    </div>
  );
}
