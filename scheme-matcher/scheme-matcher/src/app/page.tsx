import Link from "next/link";

const steps = [
  {
    n: "1",
    title: "Tell us your project",
    body: "Business or education, estimated cost, family income. Takes under a minute.",
  },
  {
    n: "2",
    title: "Get matched instantly",
    body: "Our rule engine checks your details against every concessional SC credit scheme and shows exactly why it fits.",
  },
  {
    n: "3",
    title: "See the real numbers",
    body: "EMI, moratorium period, and total payable — calculated against the scheme's actual interest slab.",
  },
  {
    n: "4",
    title: "Find who can disburse it",
    body: "The nearest Channel Partner authorised for that scheme, with a fund-health indicator.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper)]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[var(--color-amber-600)]">
            Channel Finance, Simplified
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-semibold leading-[1.1] text-[var(--color-teal-900)] sm:text-6xl">
            One scheme fits your project. Let&apos;s find it in a minute.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--color-ink)]/80">
            Over 100 Channel Partners disburse SC concessional credit — Micro
            Finance, Term Loans, Educational Loans. Most applicants never find
            the right one. Disha Credit matches you to the exact scheme, shows
            your real EMI, and routes you to the nearest partner who can
            actually process it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/recommend"
              className="rounded-full bg-[var(--color-teal-900)] px-6 py-3 text-sm font-medium text-[var(--color-cream)] transition-transform hover:scale-[1.02]"
            >
              Find my scheme →
            </Link>
            <a
              href="#how"
              className="rounded-full border border-[var(--color-teal-900)] px-6 py-3 text-sm font-medium text-[var(--color-teal-900)]"
            >
              How it works
            </a>
          </div>

          {/* Coverage strip — the "up to 90% of project cost" fact, made visual */}
          <div className="mt-12 flex max-w-md items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-cream)] p-4">
            <div className="font-display text-3xl font-semibold text-[var(--color-teal-500)]">
              90%
            </div>
            <p className="text-sm text-[var(--color-ink)]/75">
              of your project or education cost can be covered at 6.5–8%
              concessional interest, for families earning under ₹5L/year.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-teal-900)]">
          Four steps, no branch visits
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

      <section className="border-t border-[var(--color-line)] bg-[var(--color-teal-900)] py-14">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-cream)] sm:text-3xl">
            Confusion shouldn&apos;t delay a disbursement.
          </h2>
          <Link
            href="/recommend"
            className="mt-6 inline-block rounded-full bg-[var(--color-amber-500)] px-6 py-3 text-sm font-medium text-[var(--color-teal-900)]"
          >
            Start now — takes 60 seconds
          </Link>
        </div>
      </section>
    </div>
  );
}
