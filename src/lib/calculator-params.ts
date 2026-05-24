import { prisma } from "./prisma";
import type { CalculatorParams } from "./calculator";

const DEFAULT_PARAMS: CalculatorParams = {
  residentialSunHours: 3,
  businessSunHours: 3.5,
  residentialSavingsPrice: 2000,
  powerSafetyFactor: 1.2,
  panelWattage: 500,
  areaFactor: 3,
  baseCostPerKwp: 8_000_000,
  batteryCostPerKwp: 12_000_000,
  batteryUnitCostPer5Kwh: 25_000_000,
  batteryEfficiency: 0.8,
  batteryCapacityFactor: 5,
  batteryCalcSunHours: 4,
  singlePhaseWarningKwp: 5,
  residentialTiers: [
    { maxKwh: 50, price: 1984 },
    { maxKwh: 50, price: 2050 },
    { maxKwh: 100, price: 2380 },
    { maxKwh: 100, price: 2998 },
    { maxKwh: 100, price: 3350 },
    { maxKwh: Infinity, price: 3460 },
  ],
  businessNormalPrice: 3152,
  businessLowPrice: 1918,
  businessPeakPrice: 5422,
};

const PARAM_KEY_MAP: Record<string, keyof Omit<CalculatorParams, "residentialTiers" | "businessNormalPrice" | "businessLowPrice" | "businessPeakPrice">> = {
  residential_sun_hours: "residentialSunHours",
  business_sun_hours: "businessSunHours",
  residential_savings_price: "residentialSavingsPrice",
  power_safety_factor: "powerSafetyFactor",
  panel_wattage: "panelWattage",
  area_factor: "areaFactor",
  base_cost_per_kwp: "baseCostPerKwp",
  battery_cost_per_kwp: "batteryCostPerKwp",
  battery_unit_cost_per_5kwh: "batteryUnitCostPer5Kwh",
  battery_efficiency: "batteryEfficiency",
  battery_capacity_factor: "batteryCapacityFactor",
  single_phase_warning_kwp: "singlePhaseWarningKwp",
  battery_calc_sun_hours: "batteryCalcSunHours",
};

export async function loadCalculatorParams(): Promise<CalculatorParams> {
  try {
    const [params, rates] = await Promise.all([
      prisma.calculatorParam.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.evnElectricityRate.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

    if (params.length === 0 && rates.length === 0) {
      return DEFAULT_PARAMS;
    }

    const merged: CalculatorParams = { ...DEFAULT_PARAMS };
    for (const p of params) {
      const key = PARAM_KEY_MAP[p.key];
      if (key) {
        merged[key] = p.value;
      }
    }

    const residentialTiers = rates
      .filter((r) => r.category === "residential_tier" && r.pricePerKwh != null)
      .map((r) => ({ maxKwh: r.tierMaxKwh ?? Infinity, price: r.pricePerKwh as number }));
    if (residentialTiers.length > 0) {
      merged.residentialTiers = residentialTiers;
    }

    const businessNormal = rates.find((r) => r.category === "business_normal" && r.pricePerKwh != null);
    const businessLow = rates.find((r) => r.category === "business_low" && r.pricePerKwh != null);
    const businessPeak = rates.find((r) => r.category === "business_peak" && r.pricePerKwh != null);
    if (businessNormal?.pricePerKwh != null) merged.businessNormalPrice = businessNormal.pricePerKwh;
    if (businessLow?.pricePerKwh != null) merged.businessLowPrice = businessLow.pricePerKwh;
    if (businessPeak?.pricePerKwh != null) merged.businessPeakPrice = businessPeak.pricePerKwh;

    return merged;
  } catch {
    return DEFAULT_PARAMS;
  }
}
