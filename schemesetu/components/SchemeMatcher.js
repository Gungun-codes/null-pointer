"use client";

import { useState, useRef } from "react";
import { matchSchemes } from "@/lib/data/schemes";

const PURPOSES = ["Business", "Education"];
const CATEGORIES = [
  { val: "SC", label: "Scheduled Caste" },
  { val: "ST", label: "Scheduled Tribe" },
  { val: "Woman", label: "Woman entrepreneur" },
  { val: "Vendor", label: "Street vendor" },
];
const STAGES = ["First-time / greenfield venture", "Scaling an existing business"];

export default function SchemeMatcher() {
  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState(null);
  const [category, setCategory] = useState(null);
  const [stage, setStage] = useState(STAGES[0]);
  const [income, setIncome] = useState(250000);
  const [results, setResults] = useState(null);
  const [openRow, setOpenRow] = useState(null);
  const resultsRef = useRef(null);

  function goStep(n) {
    setStep(n);
  }

  function handleReveal() {
    const matches = matchSchemes({ category, income, stage });
    setResults(matches);
    setOpenRow(null);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

  return (
    <>
      <div className="panel">
        <div className="step-track">
          <div className={`step-dot ${step === 1 ? "active" : step > 1 ? "done" : ""}`}>1</div>
          <div className="step-line" />
          <div className={`step-dot ${step === 2 ? "active" : step > 2 ? "done" : ""}`}>2</div>
          <div className="step-line" />
          <div className={`step-dot ${step === 3 ? "active" : ""}`}>3</div>
        </div>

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
              <button className="btn-primary" disabled={!purpose} onClick={() => goStep(2)}>
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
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
              <button className="btn-text" onClick={() => goStep(1)}>
                Back
              </button>
              <button className="btn-primary" disabled={!category} onClick={() => goStep(3)}>
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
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
              <button className="btn-text" onClick={() => goStep(2)}>
                Back
              </button>
              <button className="btn-primary" onClick={handleReveal}>
                Reveal my matches
              </button>
            </div>
          </div>
        )}
      </div>

      {results && (
        <section ref={resultsRef} id="results-section">
          <div className="section-head" style={{ marginTop: 56 }}>
            <p className="eyebrow">Matched for you</p>
            <h2>Your eligible schemes</h2>
            <p>Ranked by fit to your profile — tap any entry for the detail.</p>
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
