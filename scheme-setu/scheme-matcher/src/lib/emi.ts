export interface EmiInput {
  principal: number;
  annualRatePct: number;
  tenureMonths: number;
  moratoriumMonths: number;
}

export interface EmiResult {
  monthlyEmi: number;
  moratoriumInterestAccrued: number;
  principalAfterMoratorium: number;
  totalInterestPaid: number;
  totalPayable: number;
  schedule: { month: number; phase: "moratorium" | "repayment"; balance: number }[];
}

/**
 * Standard reducing-balance EMI formula, with an interest-only
 * moratorium period folded into the opening principal before EMIs begin.
 * EMI = P x r x (1+r)^n / ((1+r)^n - 1)
 */
export function calculateEmi({
  principal,
  annualRatePct,
  tenureMonths,
  moratoriumMonths,
}: EmiInput): EmiResult {
  const monthlyRate = annualRatePct / 12 / 100;

  // Interest accrues (simple, monthly-compounded) during moratorium, added to principal
  const moratoriumInterestAccrued =
    principal * Math.pow(1 + monthlyRate, moratoriumMonths) - principal;
  const principalAfterMoratorium = principal + moratoriumInterestAccrued;

  const repaymentMonths = Math.max(tenureMonths - moratoriumMonths, 1);

  const monthlyEmi =
    monthlyRate === 0
      ? principalAfterMoratorium / repaymentMonths
      : (principalAfterMoratorium *
          monthlyRate *
          Math.pow(1 + monthlyRate, repaymentMonths)) /
        (Math.pow(1 + monthlyRate, repaymentMonths) - 1);

  const totalPayable = monthlyEmi * repaymentMonths;
  const totalInterestPaid = totalPayable - principal;

  // Build a light schedule for charting (balance trend, not full amortization table)
  const schedule: EmiResult["schedule"] = [];
  for (let m = 1; m <= moratoriumMonths; m++) {
    const bal =
      principal * Math.pow(1 + monthlyRate, m);
    schedule.push({ month: m, phase: "moratorium", balance: Math.round(bal) });
  }
  let balance = principalAfterMoratorium;
  for (let m = 1; m <= repaymentMonths; m++) {
    const interestForMonth = balance * monthlyRate;
    const principalForMonth = monthlyEmi - interestForMonth;
    balance = Math.max(balance - principalForMonth, 0);
    schedule.push({
      month: moratoriumMonths + m,
      phase: "repayment",
      balance: Math.round(balance),
    });
  }

  return {
    monthlyEmi: Math.round(monthlyEmi),
    moratoriumInterestAccrued: Math.round(moratoriumInterestAccrued),
    principalAfterMoratorium: Math.round(principalAfterMoratorium),
    totalInterestPaid: Math.round(totalInterestPaid),
    totalPayable: Math.round(totalPayable),
    schedule,
  };
}
