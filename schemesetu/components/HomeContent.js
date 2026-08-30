"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function HomeContent() {
  const { t } = useLanguage();

  const howSteps = [
    { n: "01", title: t("how_1_title"), body: t("how_1_body") },
    { n: "02", title: t("how_2_title"), body: t("how_2_body") },
    { n: "03", title: t("how_3_title"), body: t("how_3_body") },
  ];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">{t("hero_eyebrow")}</p>
          <h1>
            {t("hero_title_1")}
            <br />
            {t("hero_title_2")}
          </h1>
          <p className="lede">{t("hero_lede")}</p>
          <div className="hero-actions">
            <Link href="/match" className="btn-primary">
              {t("hero_cta_primary")}
            </Link>
            <a href="#how-section" className="btn-ghost">
              {t("hero_cta_secondary")}
            </a>
          </div>

          <div className="stat-row">
            <div className="stat">
              <div className="num">{t("stat1_num")}</div>
              <div className="lbl">{t("stat1_lbl")}</div>
            </div>
            <div className="stat">
              <div className="num">{t("stat2_num")}</div>
              <div className="lbl">{t("stat2_lbl")}</div>
            </div>
            <div className="stat">
              <div className="num">{t("stat3_num")}</div>
              <div className="lbl">{t("stat3_lbl")}</div>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section id="how-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("how_eyebrow")}</p>
            <h2>{t("how_title")}</h2>
            <p>{t("how_sub")}</p>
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
            <span className="eyebrow">{t("cta_eyebrow")}</span>
          </p>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 24, margin: "0 0 20px" }}>
            {t("cta_title")}
          </h2>
          <div className="hero-actions">
            <Link href="/signup" className="btn-primary">
              {t("cta_primary")}
            </Link>
            <Link href="/login" className="btn-ghost">
              {t("cta_secondary")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}