export type ElectricityType = "residential" | "business" | "industrial";
export type PhaseType = "single" | "three";

export type CalculatorParams = {
  residentialSunHours: number;
  businessSunHours: number;
  residentialSavingsPrice: number;
  powerSafetyFactor: number;
  panelWattage: number;
  areaFactor: number;
  baseCostPerKwp: number;
  batteryCostPerKwp: number;
  batteryUnitCostPer5Kwh: number;
  batteryEfficiency: number;
  batteryCapacityFactor: number;
  batteryCalcSunHours: number;
  singlePhaseWarningKwp: number;
  residentialTiers: { maxKwh: number; price: number }[];
  businessNormalPrice: number;
  businessLowPrice: number;
  businessPeakPrice: number;
};

export type EstimateInput = {
  monthlyBill: number;
  daytimeRatio: number;
  electricityType: ElectricityType;
  phase: PhaseType;
  batteryKwh: number;
};

export type PlanResult = {
  batteryKwh: number;
  storageCapacity: number;
  suggestedKwp: number;
  areaM2: number;
  monthlySavings: number | null;
  investmentCost: number | null;
  paybackYears: number | null;
  phaseNote: string;
  selected: boolean;
};

export type EstimateResult = {
  monthlyKwh: number | null;
  suggestedKwp: number | null;
  areaM2: number | null;
  monthlySavings: number | null;
  yearlySavings: number | null;
  lifetime30Savings: number | null;
  investmentCost: number | null;
  paybackYears: number | null;
  phaseNote: string;
  plans: PlanResult[];
  error?: string;
};

export const BATTERY_OPTIONS = [0, 5, 10, 15, 30, 60] as const;

export type InvestmentGoal = "max_savings" | "fast_payback" | "with_battery";

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

export function residentialKwhFromBill(bill: number, tiers: { maxKwh: number; price: number }[]) {
  let remaining = bill;
  let total = 0;
  for (let i = 0; i < tiers.length; i++) {
    const { maxKwh, price } = tiers[i];
    const tierKwh = i < tiers.length - 1 ? Math.min(Math.max(remaining / price, 0), maxKwh) : Math.max(remaining / price, 0);
    total += tierKwh;
    remaining -= tierKwh * price;
  }
  return total;
}

export function businessKwhFromBill(
  bill: number,
  daytimeRatio: number,
  prices: { normal: number; low: number; peak: number },
) {
  const offDay = 1 - daytimeRatio;
  return bill * (daytimeRatio / prices.normal) + (bill * offDay) / 2 / prices.low + (bill * offDay) / 2 / prices.peak;
}

export function monthlyKwhFromBill(input: EstimateInput, params: CalculatorParams): number | null {
  if (input.electricityType === "industrial") return null;
  if (input.electricityType === "residential") {
    return residentialKwhFromBill(input.monthlyBill, params.residentialTiers);
  }
  return businessKwhFromBill(input.monthlyBill, input.daytimeRatio, {
    normal: params.businessNormalPrice,
    low: params.businessLowPrice,
    peak: params.businessPeakPrice,
  });
}

function sunHours(type: ElectricityType, params: CalculatorParams) {
  if (type === "business") return params.businessSunHours;
  if (type === "residential") return params.residentialSunHours;
  return 0;
}

function suggestedKwp(monthlyKwh: number, type: ElectricityType, params: CalculatorParams) {
  const hours = sunHours(type, params);
  if (!hours) return null;
  return round1(monthlyKwh / 30 / hours) * params.powerSafetyFactor;
}

function areaFromKwp(kwp: number, params: CalculatorParams) {
  return round1((kwp * 1000) / params.panelWattage * params.areaFactor);
}

function storageCapacity(monthlyKwh: number, batteryKwh: number, daytimeRatio: number, params: CalculatorParams) {
  if (batteryKwh <= 0) return 0;
  return round1((monthlyKwh / 30 / params.batteryCalcSunHours) * params.powerSafetyFactor * params.batteryCapacityFactor * (1 - daytimeRatio)) /
    batteryKwh /
    params.batteryEfficiency;
}

function monthlySavingsForPlan(
  monthlyKwh: number,
  kwp: number,
  batteryKwh: number,
  storage: number,
  input: EstimateInput,
  params: CalculatorParams,
): number | null {
  if (input.electricityType === "industrial") return null;

  if (input.electricityType === "residential") {
    if (storage > 1) {
      return (batteryKwh * params.batteryEfficiency + kwp * 2 * input.daytimeRatio) * 30 * params.residentialSavingsPrice;
    }
    if (storage === 0) {
      return kwp * 2 * input.daytimeRatio * 30 * params.residentialSavingsPrice;
    }
    return null;
  }

  const avgBusinessPrice = (params.businessNormalPrice + params.businessLowPrice + params.businessPeakPrice) / 3;
  if (storage > 1) {
    return (batteryKwh * params.batteryEfficiency + kwp * 2 * input.daytimeRatio) * 30 * avgBusinessPrice;
  }
  if (storage === 0) {
    return kwp * 2 * input.daytimeRatio * 30 * params.businessNormalPrice;
  }
  return null;
}

function investmentCost(kwp: number, batteryKwh: number, params: CalculatorParams) {
  if (batteryKwh <= 0) return kwp * params.baseCostPerKwp;
  return kwp * params.batteryCostPerKwp + (batteryKwh / 5) * params.batteryUnitCostPer5Kwh;
}

function phaseNote(kwp: number | null, phase: PhaseType, params: CalculatorParams) {
  if (kwp == null) return "Chưa có dữ liệu";
  if (phase === "single") {
    return kwp > params.singlePhaseWarningKwp ? "Nên kiểm tra phương án 3 pha" : "Phù hợp 1 pha";
  }
  return "Phù hợp 3 pha";
}

function planPhaseNote(kwp: number | null, phase: PhaseType, params: CalculatorParams, selected: boolean) {
  if (selected) return "Đang chọn";
  if (kwp == null) return "Chưa có dữ liệu";
  if (phase === "single") {
    return kwp > params.singlePhaseWarningKwp ? "Cân nhắc 3 pha" : "Phương án 1 pha";
  }
  return "Phương án 3 pha";
}

export function buildPlan(
  monthlyKwh: number,
  kwp: number,
  area: number,
  batteryKwh: number,
  input: EstimateInput,
  params: CalculatorParams,
  selected: boolean,
): PlanResult {
  const storage = storageCapacity(monthlyKwh, batteryKwh, input.daytimeRatio, params);
  const savings = monthlySavingsForPlan(monthlyKwh, kwp, batteryKwh, storage, input, params);
  const cost = input.electricityType === "industrial" ? null : investmentCost(kwp, batteryKwh, params);
  const payback =
    savings && cost && savings > 0 ? round1(cost / savings / 12) : null;

  return {
    batteryKwh,
    storageCapacity: storage,
    suggestedKwp: kwp,
    areaM2: area,
    monthlySavings: savings,
    investmentCost: cost,
    paybackYears: payback,
    phaseNote: planPhaseNote(kwp, input.phase, params, selected),
    selected,
  };
}

export function estimateSolar(input: EstimateInput, params: CalculatorParams): EstimateResult {
  if (input.electricityType === "industrial") {
    return {
      monthlyKwh: null,
      suggestedKwp: null,
      areaM2: null,
      monthlySavings: null,
      yearlySavings: null,
      lifetime30Savings: null,
      investmentCost: null,
      paybackYears: null,
      phaseNote: "Chưa có dữ liệu sản xuất",
      plans: [],
      error: "Chưa có dữ liệu sản xuất",
    };
  }

  const monthlyKwh = monthlyKwhFromBill(input, params);
  if (monthlyKwh == null) {
    return {
      monthlyKwh: null,
      suggestedKwp: null,
      areaM2: null,
      monthlySavings: null,
      yearlySavings: null,
      lifetime30Savings: null,
      investmentCost: null,
      paybackYears: null,
      phaseNote: "Chưa có dữ liệu",
      plans: [],
      error: "Chưa có dữ liệu",
    };
  }

  const kwp = suggestedKwp(monthlyKwh, input.electricityType, params);
  const area = kwp != null ? areaFromKwp(kwp, params) : null;

  const plans = BATTERY_OPTIONS.map((batteryKwh) =>
    buildPlan(monthlyKwh, kwp ?? 0, area ?? 0, batteryKwh, input, params, batteryKwh === input.batteryKwh),
  );

  const selected = plans.find((p) => p.selected) ?? plans[0];
  const monthlySavings = selected?.monthlySavings ?? null;

  return {
    monthlyKwh: round1(monthlyKwh),
    suggestedKwp: kwp,
    areaM2: area,
    monthlySavings,
    yearlySavings: monthlySavings != null ? monthlySavings * 12 : null,
    lifetime30Savings: monthlySavings != null ? monthlySavings * 12 * 30 : null,
    investmentCost: selected?.investmentCost ?? null,
    paybackYears: selected?.paybackYears ?? null,
    phaseNote: phaseNote(kwp, input.phase, params),
    plans,
  };
}

export function batteryForGoal(goal: InvestmentGoal, result: EstimateResult): number {
  const valid = result.plans.filter((p) => p.monthlySavings != null && p.investmentCost != null);
  if (valid.length === 0) return 0;

  if (goal === "with_battery") {
    return valid.find((p) => p.batteryKwh >= 10)?.batteryKwh ?? valid.find((p) => p.batteryKwh > 0)?.batteryKwh ?? 10;
  }
  if (goal === "fast_payback") {
    const sorted = [...valid].sort((a, b) => (a.paybackYears ?? 999) - (b.paybackYears ?? 999));
    return sorted[0]?.batteryKwh ?? 0;
  }
  const sorted = [...valid].sort((a, b) => (b.monthlySavings ?? 0) - (a.monthlySavings ?? 0));
  return sorted[0]?.batteryKwh ?? 0;
}
