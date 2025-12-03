export interface AnnuityInputs {
  initialPayment: number;
  numberOfPeriods: number;
  interestRate: number;
  growthRate: number;
  annuityType: 'ordinary' | 'due';
  calculationType: 'geometric' | 'arithmetic';
  valueType: 'present' | 'future';
}

export interface AnnuityResult {
  value: number;
  totalPayments: number;
  totalInterest: number;
  effectiveGrowth: number;
  breakdown: CalculationBreakdown;
}

export interface CalculationBreakdown {
  formula: string;
  steps: string[];
  periodDetails?: PeriodDetail[];
}

export interface PeriodDetail {
  period: number;
  payment: number;
  presentValue: number;
  futureValue: number;
  cumulativeValue: number;
}

const EPSILON = 0.0001;

export function calculateAnnuity(inputs: AnnuityInputs): AnnuityResult {
  const { calculationType, valueType } = inputs;

  let result: AnnuityResult;

  if (calculationType === 'geometric') {
    if (valueType === 'present') {
      result = calculateGeometricPV(inputs);
    } else {
      result = calculateGeometricFV(inputs);
    }
  } else {
    if (valueType === 'present') {
      result = calculateArithmeticPV(inputs);
    } else {
      result = calculateArithmeticFV(inputs);
    }
  }

  return result;
}

function calculateGeometricPV(inputs: AnnuityInputs): AnnuityResult {
  const { initialPayment: C, numberOfPeriods: n, interestRate: i, growthRate: g, annuityType } = inputs;

  let pv: number;
  let formula: string;
  const steps: string[] = [];

  if (Math.abs(i - g) < EPSILON) {
    pv = (C * n) / (1 + i);
    formula = 'PV = C × n / (1 + i)';
    steps.push(`Using special formula when i = g`);
    steps.push(`PV = ${C.toFixed(2)} × ${n} / (1 + ${i.toFixed(4)})`);
    steps.push(`PV = ${(C * n).toFixed(4)} / ${(1 + i).toFixed(4)}`);
    steps.push(`PV = ${pv.toFixed(4)}`);
  } else {
    const ratio = (1 + g) / (1 + i);
    const numerator = 1 - Math.pow(ratio, n);
    const denominator = i - g;
    pv = C * (numerator / denominator);
    
    formula = 'PV = C × [(1 - ((1+g)/(1+i))^n) / (i - g)]';
    steps.push(`Calculate ratio: (1+g)/(1+i) = ${ratio.toFixed(6)}`);
    steps.push(`Calculate ratio^n: ${ratio.toFixed(6)}^${n} = ${Math.pow(ratio, n).toFixed(6)}`);
    steps.push(`Numerator: 1 - ${Math.pow(ratio, n).toFixed(6)} = ${numerator.toFixed(6)}`);
    steps.push(`Denominator: ${i.toFixed(4)} - ${g.toFixed(4)} = ${denominator.toFixed(6)}`);
    steps.push(`PV = ${C.toFixed(2)} × ${(numerator / denominator).toFixed(6)}`);
    steps.push(`PV = ${pv.toFixed(4)}`);
  }

  if (annuityType === 'due') {
    steps.push(`Adjusting for annuity due: PV × (1 + i)`);
    pv = pv * (1 + i);
    steps.push(`PV = ${pv.toFixed(4)}`);
  }

  const periodDetails = generateGeometricPeriodDetails(inputs, 'present');
  const totalPayments = calculateTotalPayments(inputs);
  const totalInterest = pv - totalPayments;
  const effectiveGrowth = totalPayments > 0 ? ((totalPayments - C * n) / (C * n)) * 100 : 0;

  return {
    value: pv,
    totalPayments,
    totalInterest,
    effectiveGrowth,
    breakdown: {
      formula,
      steps,
      periodDetails,
    },
  };
}

function calculateGeometricFV(inputs: AnnuityInputs): AnnuityResult {
  const { initialPayment: C, numberOfPeriods: n, interestRate: i, growthRate: g, annuityType } = inputs;

  let fv: number;
  let formula: string;
  const steps: string[] = [];

  if (Math.abs(i - g) < EPSILON) {
    fv = C * n * Math.pow(1 + i, n - 1);
    formula = 'FV = C × n × (1+i)^(n-1)';
    steps.push(`Using special formula when i = g`);
    steps.push(`FV = ${C.toFixed(2)} × ${n} × (1 + ${i.toFixed(4)})^${n - 1}`);
    steps.push(`FV = ${(C * n).toFixed(4)} × ${Math.pow(1 + i, n - 1).toFixed(6)}`);
    steps.push(`FV = ${fv.toFixed(4)}`);
  } else {
    const term1 = Math.pow(1 + i, n);
    const term2 = Math.pow(1 + g, n);
    const numerator = term1 - term2;
    const denominator = i - g;
    fv = C * (numerator / denominator);
    
    formula = 'FV = C × [((1+i)^n - (1+g)^n) / (i - g)]';
    steps.push(`Calculate (1+i)^n: (1+${i.toFixed(4)})^${n} = ${term1.toFixed(6)}`);
    steps.push(`Calculate (1+g)^n: (1+${g.toFixed(4)})^${n} = ${term2.toFixed(6)}`);
    steps.push(`Numerator: ${term1.toFixed(6)} - ${term2.toFixed(6)} = ${numerator.toFixed(6)}`);
    steps.push(`Denominator: ${i.toFixed(4)} - ${g.toFixed(4)} = ${denominator.toFixed(6)}`);
    steps.push(`FV = ${C.toFixed(2)} × ${(numerator / denominator).toFixed(6)}`);
    steps.push(`FV = ${fv.toFixed(4)}`);
  }

  if (annuityType === 'due') {
    steps.push(`Adjusting for annuity due: FV × (1 + i)`);
    fv = fv * (1 + i);
    steps.push(`FV = ${fv.toFixed(4)}`);
  }

  const periodDetails = generateGeometricPeriodDetails(inputs, 'future');
  const totalPayments = calculateTotalPayments(inputs);
  const totalInterest = fv - totalPayments;
  const effectiveGrowth = totalPayments > 0 ? ((totalPayments - C * n) / (C * n)) * 100 : 0;

  return {
    value: fv,
    totalPayments,
    totalInterest,
    effectiveGrowth,
    breakdown: {
      formula,
      steps,
      periodDetails,
    },
  };
}

function calculateArithmeticPV(inputs: AnnuityInputs): AnnuityResult {
  const { initialPayment: C, numberOfPeriods: n, interestRate: i, growthRate: g, annuityType } = inputs;

  const G = C * g;

  const term1 = (C / i) * (1 - Math.pow(1 + i, -n));
  const term2Part1 = (1 - Math.pow(1 + i, -n)) / i;
  const term2Part2 = n / Math.pow(1 + i, n);
  const term2 = (G / i) * (term2Part1 - term2Part2);
  let pv = term1 + term2;

  const formula = 'PV = (C/i) × [1 - (1+i)^(-n)] + (G/i) × [(1 - (1+i)^(-n))/i - n/(1+i)^n]';
  const steps: string[] = [];
  
  steps.push(`Growth amount per period: G = ${C.toFixed(2)} × ${g.toFixed(4)} = ${G.toFixed(4)}`);
  steps.push(`Term 1: (C/i) × [1 - (1+i)^(-n)]`);
  steps.push(`  = (${C.toFixed(2)}/${i.toFixed(4)}) × [1 - ${Math.pow(1 + i, -n).toFixed(6)}]`);
  steps.push(`  = ${term1.toFixed(4)}`);
  steps.push(`Term 2: (G/i) × [(1 - (1+i)^(-n))/i - n/(1+i)^n]`);
  steps.push(`  = (${G.toFixed(4)}/${i.toFixed(4)}) × [${term2Part1.toFixed(6)} - ${term2Part2.toFixed(6)}]`);
  steps.push(`  = ${term2.toFixed(4)}`);
  steps.push(`PV = ${term1.toFixed(4)} + ${term2.toFixed(4)} = ${pv.toFixed(4)}`);

  if (annuityType === 'due') {
    steps.push(`Adjusting for annuity due: PV × (1 + i)`);
    pv = pv * (1 + i);
    steps.push(`PV = ${pv.toFixed(4)}`);
  }

  const periodDetails = generateArithmeticPeriodDetails(inputs, 'present');
  const totalPayments = calculateTotalPayments(inputs);
  const totalInterest = pv - totalPayments;
  const effectiveGrowth = totalPayments > 0 ? ((totalPayments - C * n) / (C * n)) * 100 : 0;

  return {
    value: pv,
    totalPayments,
    totalInterest,
    effectiveGrowth,
    breakdown: {
      formula,
      steps,
      periodDetails,
    },
  };
}

function calculateArithmeticFV(inputs: AnnuityInputs): AnnuityResult {
  const { initialPayment: C, numberOfPeriods: n, interestRate: i, growthRate: g, annuityType } = inputs;

  const G = C * g;

  const term1 = (C / i) * (Math.pow(1 + i, n) - 1);
  const term2Part1 = (Math.pow(1 + i, n) - 1) / i;
  const term2 = (G / i) * (term2Part1 - n);
  let fv = term1 + term2;

  const formula = 'FV = (C/i) × [(1+i)^n - 1] + (G/i) × [((1+i)^n - 1)/i - n]';
  const steps: string[] = [];
  
  steps.push(`Growth amount per period: G = ${C.toFixed(2)} × ${g.toFixed(4)} = ${G.toFixed(4)}`);
  steps.push(`Term 1: (C/i) × [(1+i)^n - 1]`);
  steps.push(`  = (${C.toFixed(2)}/${i.toFixed(4)}) × [${Math.pow(1 + i, n).toFixed(6)} - 1]`);
  steps.push(`  = ${term1.toFixed(4)}`);
  steps.push(`Term 2: (G/i) × [((1+i)^n - 1)/i - n]`);
  steps.push(`  = (${G.toFixed(4)}/${i.toFixed(4)}) × [${term2Part1.toFixed(6)} - ${n}]`);
  steps.push(`  = ${term2.toFixed(4)}`);
  steps.push(`FV = ${term1.toFixed(4)} + ${term2.toFixed(4)} = ${fv.toFixed(4)}`);

  if (annuityType === 'due') {
    steps.push(`Adjusting for annuity due: FV × (1 + i)`);
    fv = fv * (1 + i);
    steps.push(`FV = ${fv.toFixed(4)}`);
  }

  const periodDetails = generateArithmeticPeriodDetails(inputs, 'future');
  const totalPayments = calculateTotalPayments(inputs);
  const totalInterest = fv - totalPayments;
  const effectiveGrowth = totalPayments > 0 ? ((totalPayments - C * n) / (C * n)) * 100 : 0;

  return {
    value: fv,
    totalPayments,
    totalInterest,
    effectiveGrowth,
    breakdown: {
      formula,
      steps,
      periodDetails,
    },
  };
}

function generateGeometricPeriodDetails(
  inputs: AnnuityInputs,
  valueType: 'present' | 'future'
): PeriodDetail[] {
  const { initialPayment: C, numberOfPeriods: n, interestRate: i, growthRate: g, annuityType } = inputs;
  const details: PeriodDetail[] = [];
  let cumulativeValue = 0;

  for (let t = 1; t <= n; t++) {
    const adjustedPeriod = annuityType === 'due' ? t - 1 : t;
    const payment = C * Math.pow(1 + g, t - 1);
    
    let presentValue: number;
    let futureValue: number;

    if (annuityType === 'due') {
      presentValue = payment / Math.pow(1 + i, adjustedPeriod);
      futureValue = payment * Math.pow(1 + i, n - adjustedPeriod);
    } else {
      presentValue = payment / Math.pow(1 + i, t);
      futureValue = payment * Math.pow(1 + i, n - t);
    }

    cumulativeValue += valueType === 'present' ? presentValue : futureValue;

    details.push({
      period: t,
      payment,
      presentValue,
      futureValue,
      cumulativeValue,
    });
  }

  return details;
}

function generateArithmeticPeriodDetails(
  inputs: AnnuityInputs,
  valueType: 'present' | 'future'
): PeriodDetail[] {
  const { initialPayment: C, numberOfPeriods: n, interestRate: i, growthRate: g, annuityType } = inputs;
  const G = C * g;
  const details: PeriodDetail[] = [];
  let cumulativeValue = 0;

  for (let t = 1; t <= n; t++) {
    const adjustedPeriod = annuityType === 'due' ? t - 1 : t;
    const payment = C + G * (t - 1);
    
    let presentValue: number;
    let futureValue: number;

    if (annuityType === 'due') {
      presentValue = payment / Math.pow(1 + i, adjustedPeriod);
      futureValue = payment * Math.pow(1 + i, n - adjustedPeriod);
    } else {
      presentValue = payment / Math.pow(1 + i, t);
      futureValue = payment * Math.pow(1 + i, n - t);
    }

    cumulativeValue += valueType === 'present' ? presentValue : futureValue;

    details.push({
      period: t,
      payment,
      presentValue,
      futureValue,
      cumulativeValue,
    });
  }

  return details;
}

function calculateTotalPayments(inputs: AnnuityInputs): number {
  const { initialPayment: C, numberOfPeriods: n, growthRate: g, calculationType } = inputs;
  
  let total = 0;

  if (calculationType === 'geometric') {
    if (Math.abs(g) < EPSILON) {
      total = C * n;
    } else {
      total = C * (Math.pow(1 + g, n) - 1) / g;
    }
  } else {
    const G = C * g;
    total = n * C + G * n * (n - 1) / 2;
  }

  return total;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`;
}

