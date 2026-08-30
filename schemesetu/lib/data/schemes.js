export const allSchemes = [
  {
    id: "nsfdc-term-loan",
    name: "NSFDC Term Loan",
    body: "National SC Finance & Development Corporation",
    amount: "Up to Rs. 30,00,000",
    cat: ["SC"],
    maxIncome: 300000,
    desc: "A concessional term loan covering up to 90% of your project cost, with a 6-month moratorium before repayment begins. Designed specifically for SC entrepreneurs starting or expanding a venture.",
    tags: ["Concessional rate", "6-month moratorium"],
  },
  {
    id: "stand-up-india",
    name: "Stand-Up India",
    body: "SIDBI, scheduled commercial banks",
    amount: "Rs. 10,00,000 – 1,00,00,000",
    cat: ["SC", "ST", "Woman"],
    maxIncome: null,
    stageOnly: "First-time / greenfield venture",
    desc: "A composite loan for a first-time, greenfield business — covering both term loan and working capital, up to 75% of your project cost.",
    tags: ["Greenfield only", "Composite loan"],
  },
  {
    id: "mahila-samriddhi",
    name: "Mahila Samriddhi Yojana",
    body: "NSFDC",
    amount: "Up to Rs. 60,000",
    cat: ["SC", "Woman"],
    maxIncome: 300000,
    desc: "A smaller, faster micro-credit line for SC women entrepreneurs, with a preferential interest rate and a 3.5-year repayment window.",
    tags: ["Women-only", "Fast disbursal"],
  },
  {
    id: "pm-svanidhi",
    name: "PM SVANidhi",
    body: "Ministry of Housing & Urban Affairs",
    amount: "Rs. 10,000 – 50,000",
    cat: ["Vendor"],
    maxIncome: null,
    desc: "A collateral-free, tiered micro-loan for street vendors, disbursed in three increasing tranches with a 7% interest subsidy on timely repayment.",
    tags: ["Collateral-free", "Interest subsidy"],
  },
  {
    id: "msme-sc-st-support",
    name: "MSME SC/ST Entrepreneurship Support",
    body: "State MSME Department",
    amount: "Varies by state",
    cat: ["SC", "ST"],
    maxIncome: null,
    desc: "A capital investment and interest subsidy for SC/ST-owned MSMEs holding at least 51% ownership, available within one year of commercial production.",
    tags: ["State-administered", "51%+ ownership"],
  },
];

export function matchSchemes({ category, income, stage }) {
  let matches = allSchemes.filter((s) =>
    category ? s.cat.includes(category) : true
  );

  matches = matches.filter((s) => (s.maxIncome ? income <= s.maxIncome : true));

  if (stage) {
    matches = matches.filter((s) => (s.stageOnly ? s.stageOnly === stage : true));
  }

  if (matches.length === 0) {
    matches = [allSchemes.find((s) => s.id === "stand-up-india")];
  }

  return matches;
}
