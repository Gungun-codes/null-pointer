import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const howSteps = [
  {
    n: "01",
    title: "Tell us the purpose",
    body: "Business or education — one tap sets the direction.",
  },
  {
    n: "02",
    title: "Tell us your category",
    body: "SC, ST, woman entrepreneur, or street vendor — whatever applies.",
  },
  {
    n: "03",
    title: "Get your ranked matches",
    body: "Every eligible scheme, explained in plain language, no jargon.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">SIH26092 · Ministry of Social Justice &amp; Empowerment</p>
          <h1>
            Every scheme you qualify for.
            <br />
            Quietly, in one place.
          </h1>
          <p className="lede">
            A private, personal reading of every government scheme available to you —
            matched against your exact profile, ranked by fit, and explained without the
            jargon.
          </p>
          <div className="hero-actions">
            <Link href="/match" className="btn-primary">
              Find my schemes
            </Link>
            <a href="#how-section" className="btn-ghost">
              How it works
            </a>
          </div>

          <div className="stat-row">
            <div className="stat">
              <div className="num">6+</div>
              <div className="lbl">Schemes indexed</div>
            </div>
            <div className="stat">
              <div className="num">2 min</div>
              <div className="lbl">To your matches</div>
            </div>
            <div className="stat">
              <div className="num">0</div>
              <div className="lbl">Jargon</div>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section id="how-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2>Three questions. A precise answer.</h2>
            <p>No portals to search. No forms to decode. Just what applies to you.</p>
          </div>
          <div className="how-grid">
            {howSteps.map((s) => (
              <div className="how-card" key={s.n}>
                <p className="step-num">{s.n}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section>
        <div className="wrap" style={{ textAlign: "center" }}>
          <p className="section-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Ready when you are</span>
          </p>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 24, margin: "0 0 20px" }}>
            Create a free account to save and revisit your matches.
          </h2>
          <div className="hero-actions">
            <Link href="/signup" className="btn-primary">
              Create account
            </Link>
            <Link href="/login" className="btn-ghost">
              I already have one
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
