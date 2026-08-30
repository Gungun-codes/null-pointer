export const allSchemes = [
  {
    id: "nsfdc-term-loan",
    name: "NSFDC Term Loan",
    body: "National SC Finance & Development Corporation",
    amount: "Up to Rs. 30,00,000",
    cat: ["SC"],
    maxIncome: 300000,
    sectors: null, // null = open to any sector
    desc: "A concessional term loan covering up to 90% of your project cost, with a 6-month moratorium before repayment begins. Designed specifically for SC entrepreneurs starting or expanding a venture.",
    tags: ["Concessional rate", "6-month moratorium"],
    documents: [
      "Caste certificate (SC)",
      "Aadhaar card",
      "PAN card",
      "Income certificate (family income proof)",
      "Detailed project report / business plan",
      "Bank statements — last 6 months",
      "Passport-size photographs",
    ],
    howToApply: [
      "Apply online through the NSFDC portal or through your State SC Development Corporation.",
      "Upload the required documents and your project report.",
      "The State Channelising Agency (SCA) verifies your application and forwards it to NSFDC.",
      "On approval, funds are disbursed directly to your linked bank account, usually in tranches tied to project milestones.",
    ],
  },
  {
    id: "stand-up-india",
    name: "Stand-Up India",
    body: "SIDBI, scheduled commercial banks",
    amount: "Rs. 10,00,000 – 1,00,00,000",
    cat: ["SC", "ST", "Woman"],
    maxIncome: null,
    stageOnly: "First-time / greenfield venture",
    sectors: null,
    desc: "A composite loan for a first-time, greenfield business — covering both term loan and working capital, up to 75% of your project cost.",
    tags: ["Greenfield only", "Composite loan"],
    documents: [
      "Caste certificate (SC/ST) or proof of woman entrepreneur status",
      "Aadhaar and PAN card",
      "Business registration / incorporation proof",
      "Detailed project report",
      "Address proof of business premises",
      "Quotations for machinery/equipment (if applicable)",
    ],
    howToApply: [
      "Register on the Stand-Up India portal (standupmitra.in) with your business idea.",
      "Select a nearby bank branch — the portal auto-suggests options.",
      "Submit your project report and documents online or at the branch.",
      "Attend a handholding session if scheduled, then the bank processes and disburses the composite loan.",
    ],
  },
  {
    id: "mahila-samriddhi",
    name: "Mahila Samriddhi Yojana",
    body: "NSFDC",
    amount: "Up to Rs. 60,000",
    cat: ["SC", "Woman"],
    maxIncome: 300000,
    sectors: null,
    desc: "A smaller, faster micro-credit line for SC women entrepreneurs, with a preferential interest rate and a 3.5-year repayment window.",
    tags: ["Women-only", "Fast disbursal"],
    documents: [
      "Caste certificate (SC)",
      "Aadhaar card",
      "Income certificate",
      "Simple business proposal (no formal DPR needed for this ticket size)",
      "Bank passbook copy",
    ],
    howToApply: [
      "Apply through your State SC Development Corporation office or its online portal.",
      "Submit the short-form business proposal along with your documents.",
      "Verification is typically faster than larger term loans given the smaller ticket size.",
      "Funds are disbursed to your bank account on approval.",
    ],
  },
  {
    id: "pm-svanidhi",
    name: "PM SVANidhi",
    body: "Ministry of Housing & Urban Affairs",
    amount: "Rs. 10,000 – 50,000",
    cat: ["Vendor"],
    maxIncome: null,
    sectors: null,
    desc: "A collateral-free, tiered micro-loan for street vendors, disbursed in three increasing tranches with a 7% interest subsidy on timely repayment.",
    tags: ["Collateral-free", "Interest subsidy"],
    documents: [
      "Vendor's Certificate of Vending / Identity Card (if issued by ULB)",
      "Aadhaar card",
      "Voter ID or other address proof",
      "Bank account details",
    ],
    howToApply: [
      "Apply via the PM SVANidhi portal or the PM SVANidhi mobile app.",
      "If you don't have a Certificate of Vending, you can apply for one in the same flow.",
      "Choose a lending institution (bank / NBFC / MFI) from the list shown.",
      "On approval, the first tranche (Rs. 10,000) is disbursed — repay on time to unlock the next tranche.",
    ],
  },
  {
    id: "msme-sc-st-support",
    name: "MSME SC/ST Entrepreneurship Support",
    body: "State MSME Department",
    amount: "Varies by state",
    cat: ["SC", "ST"],
    maxIncome: null,
    sectors: null,
    desc: "A capital investment and interest subsidy for SC/ST-owned MSMEs holding at least 51% ownership, available within one year of commercial production.",
    tags: ["State-administered", "51%+ ownership"],
    documents: [
      "Caste certificate (SC/ST)",
      "Udyam (MSME) registration certificate",
      "Proof of 51%+ ownership (partnership deed / shareholding pattern)",
      "Proof of commercial production start date",
      "Project cost documentation",
    ],
    howToApply: [
      "Register your business on the Udyam portal if you haven't already.",
      "Apply through your State MSME Department's SC/ST entrepreneur support cell.",
      "Submit ownership and production-start proof for verification.",
      "Subsidy is credited after the department's inspection/verification is complete.",
    ],
  },
  {
    id: "digital-msme-ecommerce",
    name: "Digital MSME — Ecommerce Onboarding Support",
    body: "Ministry of MSME",
    amount: "Up to Rs. 2,00,000 (reimbursement)",
    cat: ["SC", "ST", "Woman", "Vendor"],
    maxIncome: null,
    sectors: ["E-commerce", "D2C"],
    desc: "Reimburses onboarding, cataloguing, and initial listing fees for registered MSMEs selling through approved ecommerce marketplaces — aimed at sellers moving from offline to online.",
    tags: ["Marketplace onboarding", "Reimbursement-based"],
    documents: [
      "Udyam (MSME) registration certificate",
      "GST registration (if applicable)",
      "Marketplace seller account confirmation",
      "Invoices for onboarding/cataloguing fees paid",
      "Bank account details",
    ],
    howToApply: [
      "Register your business on the Udyam portal.",
      "Onboard onto a recognised ecommerce marketplace and retain fee invoices.",
      "Submit a reimbursement claim through the Digital MSME scheme portal with proof of spend.",
      "Verified claims are reimbursed directly to your registered bank account.",
    ],
  },
];

// Human-readable copy explaining *why* a scheme was matched, referencing
// the exact profile fields the user filled in.
export function whyMatch(scheme, profile) {
  const { category, income, stage, sector, registered } = profile;
  const reasons = [];

  if (scheme.cat.includes(category)) {
    const label =
      { SC: "Scheduled Caste", ST: "Scheduled Tribe", Woman: "woman entrepreneur", Vendor: "street vendor" }[
        category
      ] || category;
    reasons.push(`open to ${label} applicants`);
  }

  if (scheme.maxIncome) {
    reasons.push(
      `your stated income (Rs. ${income.toLocaleString("en-IN")}) is within its Rs. ${scheme.maxIncome.toLocaleString(
        "en-IN"
      )} ceiling`
    );
  } else {
    reasons.push("has no income ceiling");
  }

  if (scheme.stageOnly) {
    reasons.push(`matches your business stage (${stage})`);
  }

  if (scheme.sectors && sector) {
    reasons.push(`specifically supports ${sector} businesses`);
  }

  if (registered === "Yes" && scheme.id === "digital-msme-ecommerce") {
    reasons.push("your business is already registered, which this scheme requires");
  }

  if (reasons.length === 0) {
    return "This is the closest general-purpose scheme available given your profile.";
  }

  return `Matched because it's ${reasons.join(", ")}.`;
}

export function matchSchemes({ category, income, stage, sector }) {
  let matches = allSchemes.filter((s) => (category ? s.cat.includes(category) : true));

  matches = matches.filter((s) => (s.maxIncome ? income <= s.maxIncome : true));

  if (stage) {
    matches = matches.filter((s) => (s.stageOnly ? s.stageOnly === stage : true));
  }

  // Sector-specific schemes only surface if the sector matches; sector-agnostic
  // schemes (sectors: null) always pass through.
  if (sector) {
    matches = matches.filter((s) => (s.sectors ? s.sectors.includes(sector) : true));
  }

  if (matches.length === 0) {
    matches = [allSchemes.find((s) => s.id === "stand-up-india")];
  }

  return matches;
}