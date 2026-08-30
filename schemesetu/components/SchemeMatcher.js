"use client";

import { useState, useRef } from "react";
import { matchSchemes, whyMatch } from "@/lib/data/schemes";
import { SECTORS } from "@/lib/data/community";

const PURPOSES = ["Business", "Education"];
const CATEGORIES = [
  { val: "SC", label: "Scheduled Caste" },
  { val: "ST", label: "Scheduled Tribe" },
  { val: "Woman", label: "Woman entrepreneur" },
  { val: "Vendor", label: "Street vendor" },
];
const STAGES = ["First-time / greenfield venture", "Scaling an existing business"];
const BUSINESS_TYPES = ["D2C", "B2B", "B2C", "Marketplace / Aggregator", "Services", "Other"];

// Step order is dynamic: business path has one extra sub-step for business
// details; education path skips straight to category.
export default function SchemeMatcher() {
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

  const THINKING_LINES = [
    "Reading your profile…",
    "Cross-referencing 6 government schemes…",
    "Checking income and category eligibility…",
    "Ranking by fit to your business…",
    "Personalizing your results…",
  ];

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
    const currentProfile = { category, income, stage, sector, businessType, registered, pwd, purpose };
    const matches = matchSchemes({ category, income, stage, sector });

    setIsThinking(true);
    setThinkingLine(0);

    // Purely presentational: the matching itself is instant rule-based
    // filtering, but stepping through these lines makes the personalization
    // legible instead of an opaque instant swap.
    const lineDelay = 620;
    THINKING_LINES.forEach((_, i) => {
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
    }, THINKING_LINES.length * lineDelay + 300);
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
            <p className="field-label">What is this for?</p>
            <div className="pill-group">
              {PURPOSES.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`pill ${purpose === p ? "selected" : ""}`}
                  onClick={() => setPurpose(p)}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="step-actions">
              <span />
              <button className="btn-primary" disabled={!purpose} onClick={handlePurposeContinue}>
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 2 (Business path only): business details */}
        {isBusinessDetailStep && (
          <div className="step-view">
            <p className="field-label">What does your business do?</p>
            <div className="field">
              <select value={sector || ""} onChange={(e) => setSector(e.target.value || null)}>
                <option value="">Select sector</option>
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <p className="field-label">Business type</p>
            <div className="pill-group">
              {BUSINESS_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`pill ${businessType === t ? "selected" : ""}`}
                  onClick={() => setBusinessType(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <p className="field-label">Is your business registered? (Udyam / GST / Incorporation)</p>
            <div className="pill-group">
              {["Yes", "No"].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`pill ${registered === v ? "selected" : ""}`}
                  onClick={() => setRegistered(v)}
                >
                  {v}
                </button>
              ))}
            </div>

            <p className="field-label">Do you identify as a Person with Disability (PWD)?</p>
            <div className="pill-group">
              {["Yes", "No"].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`pill ${pwd === v ? "selected" : ""}`}
                  onClick={() => setPwd(v)}
                >
                  {v}
                </button>
              ))}
            </div>

            <div className="step-actions">
              <button className="btn-text" onClick={() => setStep(1)}>
                Back
              </button>
              <button
                className="btn-primary"
                disabled={!sector || !businessType || !registered || !pwd}
                onClick={() => setStep(3)}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Category step */}
        {isCategoryStep && (
          <div className="step-view">
            <p className="field-label">Which category applies to you?</p>
            <div className="pill-group">
              {CATEGORIES.map((c) => (
                <button
                  key={c.val}
                  type="button"
                  className={`pill ${category === c.val ? "selected" : ""}`}
                  onClick={() => setCategory(c.val)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="step-actions">
              <button
                className="btn-text"
                onClick={() => setStep(purpose === "Business" ? 2 : 1)}
              >
                Back
              </button>
              <button
                className="btn-primary"
                disabled={!category}
                onClick={() => setStep(finalStepNumber)}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Final step: stage + income */}
        {isFinalStep && !isThinking && (
          <div className="step-view">
            <div className="field">
              <p className="field-label">Business stage</p>
              <select value={stage} onChange={(e) => setStage(e.target.value)}>
                {STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <p className="field-label">Annual family income</p>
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
                Back
              </button>
              <button className="btn-primary" onClick={handleReveal}>
                Reveal my matches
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
            <p className="thinking-line">{THINKING_LINES[thinkingLine]}</p>
            <p className="thinking-sub">Personalizing your results based on what you told us</p>
          </div>
        )}
      </div>

      {results && profile && (
        <section ref={resultsRef} id="results-section">
          <div className="section-head" style={{ marginTop: 56 }}>
            <p className="eyebrow">Matched for you</p>
            <h2>Your eligible schemes</h2>
            <p>Ranked by fit to your profile — tap any entry for the full detail.</p>
          </div>

          <div className="ledger">
            {results.map((s, i) => (
              <div key={s.id}>
                <button
                  type="button"
                  className="ledger-row"
                  onClick={() => setOpenRow(openRow === i ? null : i)}
                >
                  <div className="ledger-left">
                    <p className="ledger-name">{s.name}</p>
                    <p className="ledger-body">{s.body}</p>
                  </div>
                  <div className="ledger-amount">{s.amount}</div>
                </button>
                {openRow === i && (
                  <div className="ledger-detail">
                    <p>{s.desc}</p>

                    <p style={{ fontWeight: 600, color: "var(--bottle-deep)" }}>
                      {whyMatch(s, profile)}
                    </p>

                    <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 6 }}>
                      Documents required
                    </p>
                    <ul style={{ margin: 0, paddingLeft: 18, color: "var(--ink-soft)", fontSize: 13.5, lineHeight: 1.8 }}>
                      {s.documents.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>

                    <p style={{ fontWeight: 600, marginTop: 16, marginBottom: 6 }}>
                      How to apply
                    </p>
                    <ol style={{ margin: 0, paddingLeft: 18, color: "var(--ink-soft)", fontSize: 13.5, lineHeight: 1.8 }}>
                      {s.howToApply.map((step_, idx) => (
                        <li key={idx}>{step_}</li>
                      ))}
                    </ol>

                    <div className="ledger-tags">
                      {s.tags.map((t) => (
                        <span className="tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="note">
            This reading reflects the eligibility rules stated by each scheme&apos;s
            sponsoring body as of your submission. Final approval always rests with the
            lending institution.
          </p>
        </section>
      )}
    </>
  );
}