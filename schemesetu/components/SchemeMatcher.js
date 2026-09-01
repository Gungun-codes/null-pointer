"use client";

import { useState, useRef } from "react";
import { matchSchemes, whyMatch, getSchemeText } from "@/lib/data/schemes";
import { SECTORS } from "@/lib/data/community";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const CATEGORIES = ["SC", "ST", "Woman", "Vendor"];
const STAGES = ["first-time", "scaling"]; // stable codes — matching logic never touches display text
const BUSINESS_TYPES = ["D2C", "B2B", "B2C", "Marketplace / Aggregator", "Services", "Other"];

// Step order is dynamic: business path has one extra sub-step for business
// details; education path skips straight to category.
export default function SchemeMatcher() {
  const { t, lang } = useLanguage();

  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState(null);

  // Business-detail sub-step fields
  const [sector, setSector] = useState(null);
  const [businessType, setBusinessType] = useState(null);
  const [registered, setRegistered] = useState(null);
  const [pwd, setPwd] = useState(null);

  const [category, setCategory] = useState(null);
  const [stage, setStage] = useState(STAGES[0]);
  const [income, setIncome] = useState(250000);

  const [results, setResults] = useState(null);
  const [profile, setProfile] = useState(null);
  const [openRow, setOpenRow] = useState(null);
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingLine, setThinkingLine] = useState(0);
  const resultsRef = useRef(null);

  const THINKING_KEYS = ["thinking_1", "thinking_2", "thinking_3", "thinking_4", "thinking_5"];
  const stageLabel = (code) => t(code === "first-time" ? "stage_1" : "stage_2");
  const categoryLabel = (val) =>
    ({ SC: t("cat_sc"), ST: t("cat_st"), Woman: t("cat_woman"), Vendor: t("cat_vendor") }[val] || val);

  const totalSteps = purpose === "Business" ? 4 : 3;

  // Maps the dynamic step number to which "slot" is being shown, since the
  // business-detail slot only exists on the Business path.
  const isBusinessDetailStep = purpose === "Business" && step === 2;
  const categoryStepNumber = purpose === "Business" ? 3 : 2;
  const finalStepNumber = purpose === "Business" ? 4 : 3;
  const isCategoryStep = step === categoryStepNumber;
  const isFinalStep = step === finalStepNumber;

  function handlePurposeContinue() {
    setStep(2);
  }

  function handleReveal() {
    // whyMatch() reads the human-readable stage label, so we pass that
    // in the profile while `stage` itself stays a stable code for matching.
    const currentProfile = {
      category,
      income,
      stage: stageLabel(stage),
      sector,
      businessType,
      registered,
      pwd,
      purpose,
    };
    const matches = matchSchemes({ purpose, category, income, stage, sector });

    setIsThinking(true);
    setThinkingLine(0);

    // Purely presentational: the matching itself is instant rule-based
    // filtering, but stepping through these lines makes the personalization
    // legible instead of an opaque instant swap.
    const lineDelay = 620;
    THINKING_KEYS.forEach((_, i) => {
      setTimeout(() => setThinkingLine(i), i * lineDelay);
    });

    setTimeout(() => {
      setIsThinking(false);
      setResults(matches);
      setProfile(currentProfile);
      setOpenRow(null);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }, THINKING_KEYS.length * lineDelay + 300);
  }

  return (
    <>
      <div className="panel">
        <div className="step-track">
          {Array.from({ length: totalSteps }).map((_, i) => {
            const n = i + 1;
            return (
              <span key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className={`step-dot ${step === n ? "active" : step > n ? "done" : ""}`}>
                  {n}
                </span>
                {n < totalSteps && <span className="step-line" />}
              </span>
            );
          })}
        </div>

        {/* Step 1: purpose */}
        {step === 1 && (
          <div className="step-view">
            <p className="field-label">{t("matcher_purpose_label")}</p>
            <div className="pill-group">
              <button
                type="button"
                className={`pill ${purpose === "Business" ? "selected" : ""}`}
                onClick={() => setPurpose("Business")}
              >
                {t("purpose_business")}
              </button>
              <button
                type="button"
                className={`pill ${purpose === "Education" ? "selected" : ""}`}
                onClick={() => setPurpose("Education")}
              >
                {t("purpose_education")}
              </button>
            </div>
            <div className="step-actions">
              <span />
              <button className="btn-primary" disabled={!purpose} onClick={handlePurposeContinue}>
                {t("continue")}
              </button>
            </div>
          </div>
        )}

        {/* Step 2 (Business path only): business details */}
        {isBusinessDetailStep && (
          <div className="step-view">
            <p className="field-label">{t("biz_sector_label")}</p>
            <div className="field">
              <select value={sector || ""} onChange={(e) => setSector(e.target.value || null)}>
                <option value="">{t("select_sector")}</option>
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <p className="field-label">{t("biz_type_label")}</p>
            <div className="pill-group">
              {BUSINESS_TYPES.map((bt) => (
                <button
                  key={bt}
                  type="button"
                  className={`pill ${businessType === bt ? "selected" : ""}`}
                  onClick={() => setBusinessType(bt)}
                >
                  {bt}
                </button>
              ))}
            </div>

            <p className="field-label">{t("biz_registered_label")}</p>
            <div className="pill-group">
              {["Yes", "No"].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`pill ${registered === v ? "selected" : ""}`}
                  onClick={() => setRegistered(v)}
                >
                  {v === "Yes" ? t("yes") : t("no")}
                </button>
              ))}
            </div>

            <p className="field-label">{t("biz_pwd_label")}</p>
            <div className="pill-group">
              {["Yes", "No"].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`pill ${pwd === v ? "selected" : ""}`}
                  onClick={() => setPwd(v)}
                >
                  {v === "Yes" ? t("yes") : t("no")}
                </button>
              ))}
            </div>

            <div className="step-actions">
              <button className="btn-text" onClick={() => setStep(1)}>
                {t("back")}
              </button>
              <button
                className="btn-primary"
                disabled={!sector || !businessType || !registered || !pwd}
                onClick={() => setStep(3)}
              >
                {t("continue")}
              </button>
            </div>
          </div>
        )}

        {/* Category step */}
        {isCategoryStep && (
          <div className="step-view">
            <p className="field-label">{t("category_label")}</p>
            <div className="pill-group">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`pill ${category === c ? "selected" : ""}`}
                  onClick={() => setCategory(c)}
                >
                  {categoryLabel(c)}
                </button>
              ))}
            </div>
            <div className="step-actions">
              <button
                className="btn-text"
                onClick={() => setStep(purpose === "Business" ? 2 : 1)}
              >
                {t("back")}
              </button>
              <button
                className="btn-primary"
                disabled={!category}
                onClick={() => setStep(finalStepNumber)}
              >
                {t("continue")}
              </button>
            </div>
          </div>
        )}

        {/* Final step: stage + income */}
        {isFinalStep && !isThinking && (
          <div className="step-view">
            <div className="field">
              <p className="field-label">{t("stage_label")}</p>
              <select value={stage} onChange={(e) => setStage(e.target.value)}>
                {STAGES.map((s) => (
                  <option key={s} value={s}>
                    {stageLabel(s)}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <p className="field-label">{t("income_label")}</p>
              <input
                type="range"
                min={0}
                max={600000}
                step={10000}
                value={income}
                onChange={(e) => setIncome(parseInt(e.target.value, 10))}
              />
              <div className="range-readout">Rs. {income.toLocaleString("en-IN")}</div>
            </div>
            <div className="step-actions">
              <button className="btn-text" onClick={() => setStep(categoryStepNumber)}>
                {t("back")}
              </button>
              <button className="btn-primary" onClick={handleReveal}>
                {t("reveal_btn")}
              </button>
            </div>
          </div>
        )}

        {isThinking && (
          <div className="step-view thinking-panel" aria-live="polite">
            <div className="thinking-spinner" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p className="thinking-line">{t(THINKING_KEYS[thinkingLine])}</p>
            <p className="thinking-sub">{t("thinking_sub")}</p>
          </div>
        )}
      </div>

      {results && profile && (
        <section ref={resultsRef} id="results-section">
          <div className="section-head" style={{ marginTop: 56 }}>
            <p className="eyebrow">{t("results_eyebrow")}</p>
            <h2>{t("results_title")}</h2>
            <p>{t("results_sub")}</p>
            <p className="data-currency-note">{t("data_currency_note")}</p>
          </div>

          <div className="ledger">
            {results.map((s, i) => {
              const text = getSchemeText(s, lang);
              return (
                <div key={s.id}>
                  <button
                    type="button"
                    className="ledger-row"
                    onClick={() => setOpenRow(openRow === i ? null : i)}
                  >
                    <div className="ledger-left">
                      <p className="ledger-name">{text.name}</p>
                      <p className="ledger-body">{text.body}</p>
                    </div>
                    <div className="ledger-amount">{s.amount}</div>
                  </button>
                  {openRow === i && (
                    <div className="ledger-detail">
                      <p>{text.desc}</p>

                      <p style={{ fontWeight: 600, color: "var(--bottle-deep)" }}>
                        {whyMatch(s, profile, lang)}
                      </p>

                      {s.keyTerms && (
                        <div className="key-terms-row">
                          <div className="key-term">
                            <span className="key-term-label">{t("key_terms_interest")}</span>
                            <span className="key-term-value">{s.keyTerms.interest}</span>
                          </div>
                          <div className="key-term">
                            <span className="key-term-label">{t("key_terms_moratorium")}</span>
                            <span className="key-term-value">{s.keyTerms.moratorium}</span>
                          </div>
                          <div className="key-term">
                            <span className="key-term-label">{t("key_terms_repayment")}</span>
                            <span className="key-term-value">{s.keyTerms.repayment}</span>
                          </div>
                        </div>
                      )}

                      {text.caution && (
                        <div className="caution-note">
                          <strong>{t("caution_label")}: </strong>
                          {text.caution}
                        </div>
                      )}

                      <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 6 }}>
                        {t("documents_required")}
                      </p>
                      <ul style={{ margin: 0, paddingLeft: 18, color: "var(--ink-soft)", fontSize: 13.5, lineHeight: 1.8 }}>
                        {text.documents.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>

                      <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 6 }}>
                        {t("how_to_apply")}
                      </p>
                      <ol style={{ margin: 0, paddingLeft: 18, color: "var(--ink-soft)", fontSize: 13.5, lineHeight: 1.8 }}>
                        {text.howToApply.map((stepText, idx) => (
                          <li key={idx}>{stepText}</li>
                        ))}
                      </ol>

                      <div className="ledger-tags">
                        {text.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="note">{t("results_note")}</p>
        </section>
      )}
    </>
  );
}