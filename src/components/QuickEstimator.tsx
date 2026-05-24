"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { formatVnd } from "@/lib/utils";
import {
  BATTERY_OPTIONS,
  batteryForGoal,
  estimateSolar,
  type CalculatorParams,
  type ElectricityType,
  type InvestmentGoal,
  type PhaseType,
} from "@/lib/calculator";

const inputClass = "mt-1 w-full rounded-lg border px-3 py-2 text-sm";

export function QuickEstimator({ params }: { params: CalculatorParams }) {
  const [monthlyBill, setMonthlyBill] = useState("1500000");
  const [daytimeRatio, setDaytimeRatio] = useState("30");
  const [electricityType, setElectricityType] = useState<ElectricityType>("residential");
  const [phase, setPhase] = useState<PhaseType>("single");
  const [batteryKwh, setBatteryKwh] = useState<number>(0);
  const [goal, setGoal] = useState<InvestmentGoal>("max_savings");
  const [showResult, setShowResult] = useState(false);

  const result = useMemo(() => {
    if (!showResult) return null;
    const bill = Number(monthlyBill) || 0;
    const ratio = Math.min(100, Math.max(0, Number(daytimeRatio) || 0)) / 100;
    const battery = goal === "with_battery" && batteryKwh === 0 ? 10 : batteryKwh;

    const base = estimateSolar(
      {
        monthlyBill: bill,
        daytimeRatio: ratio,
        electricityType,
        phase,
        batteryKwh: battery,
      },
      params,
    );

    if (base.error) return base;

    const autoBattery = batteryForGoal(goal, base);
    if (autoBattery !== battery) {
      return estimateSolar(
        {
          monthlyBill: bill,
          daytimeRatio: ratio,
          electricityType,
          phase,
          batteryKwh: autoBattery,
        },
        params,
      );
    }
    return base;
  }, [showResult, monthlyBill, daytimeRatio, electricityType, phase, batteryKwh, goal, params]);

  function handleEstimate() {
    setShowResult(true);
  }

  return (
    <div className="rounded-xl border-2 border-khoatom-green/30 bg-green-50/50 p-5">
      <h3 className="mb-4 flex items-center gap-2 font-bold text-khoatom-dark">
        <Calculator className="h-5 w-5 text-khoatom-green" />
        Công cụ ước tính nhanh
      </h3>
      <div className="space-y-3">
        <label className="block text-xs font-medium text-gray-600">
          Hóa đơn điện trung bình/tháng (VNĐ) *
          <input
            type="number"
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(e.target.value)}
            className={inputClass}
            placeholder="VD: 1500000"
            min={0}
          />
        </label>

        <label className="block text-xs font-medium text-gray-600">
          Mức sử dụng điện từ 6h–18h (%)
          <input
            type="number"
            value={daytimeRatio}
            onChange={(e) => setDaytimeRatio(e.target.value)}
            className={inputClass}
            placeholder="VD: 30"
            min={0}
            max={100}
          />
        </label>

        <label className="block text-xs font-medium text-gray-600">
          Giá điện đang trả
          <select
            value={electricityType}
            onChange={(e) => setElectricityType(e.target.value as ElectricityType)}
            className={inputClass}
          >
            <option value="residential">Điện sinh hoạt</option>
            <option value="business">Điện kinh doanh</option>
            <option value="industrial">Điện sản xuất</option>
          </select>
        </label>

        <label className="block text-xs font-medium text-gray-600">
          Điện sử dụng
          <select value={phase} onChange={(e) => setPhase(e.target.value as PhaseType)} className={inputClass}>
            <option value="single">1 pha</option>
            <option value="three">3 pha</option>
          </select>
        </label>

        <fieldset className="space-y-2">
          <legend className="text-xs font-medium text-gray-600">Mục tiêu đầu tư</legend>
          {(
            [
              ["max_savings", "Tiết kiệm tối đa"],
              ["fast_payback", "Hoàn vốn nhanh"],
              ["with_battery", "Có pin lưu trữ"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="goal"
                value={value}
                checked={goal === value}
                onChange={() => setGoal(value)}
                className="text-khoatom-green"
              />
              {label}
            </label>
          ))}
        </fieldset>

        {(goal === "with_battery") && (
          <label className="block text-xs font-medium text-gray-600">
            Bộ lưu điện (kWh)
            <select
              value={batteryKwh}
              onChange={(e) => setBatteryKwh(Number(e.target.value))}
              className={inputClass}
            >
              {BATTERY_OPTIONS.map((kwh) => (
                <option key={kwh} value={kwh}>
                  {kwh === 0 ? "Không có pin" : `${kwh} kWh`}
                </option>
              ))}
            </select>
          </label>
        )}

        <button
          type="button"
          onClick={handleEstimate}
          className="w-full rounded-lg bg-khoatom-green py-3 font-bold text-white hover:bg-green-600"
        >
          Ước tính ngay
        </button>

        {result && (
          <div className="space-y-3 rounded-lg bg-white p-3 text-sm">
            {result.error ? (
              <p className="font-medium text-amber-700">{result.error}</p>
            ) : (
              <>
                <div className="grid gap-2">
                  <p>
                    Công suất đề xuất:{" "}
                    <strong className="text-khoatom-blue">{result.suggestedKwp ?? "—"} kWp</strong>
                  </p>
                  <p>
                    Diện tích cần lắp:{" "}
                    <strong className="text-khoatom-blue">{result.areaM2 ?? "—"} m²</strong>
                  </p>
                  <p>
                    Tiết kiệm/tháng:{" "}
                    <strong className="text-khoatom-green">
                      {result.monthlySavings != null ? formatVnd(result.monthlySavings) : "—"}
                    </strong>
                  </p>
                  <p>
                    Chi phí đầu tư:{" "}
                    <strong>{result.investmentCost != null ? formatVnd(result.investmentCost) : "—"}</strong>
                  </p>
                  <p>
                    Hoàn vốn:{" "}
                    <strong className="text-khoatom-red">
                      {result.paybackYears != null ? `${result.paybackYears} năm` : "—"}
                    </strong>
                  </p>
                  <p className="text-xs text-gray-500">{result.phaseNote}</p>
                </div>

                {result.yearlySavings != null && (
                  <div className="border-t pt-2 text-xs text-gray-600">
                    <p>12 tháng: {formatVnd(result.yearlySavings)}</p>
                    {result.lifetime30Savings != null && (
                      <p>30 năm: {formatVnd(result.lifetime30Savings)}</p>
                    )}
                  </div>
                )}

                {goal === "max_savings" && (() => {
                  const validPlans = result.plans.filter((p) => p.monthlySavings != null && p.investmentCost != null);
                  const selectedPlan = validPlans.find((p) => p.selected);
                  const fastestPlan = [...validPlans].sort((a, b) => (a.paybackYears ?? 999) - (b.paybackYears ?? 999))[0];
                  if (!selectedPlan || !fastestPlan || selectedPlan.batteryKwh === fastestPlan.batteryKwh) return null;

                  return (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                      <p className="font-semibold">Vì sao chi phí cao hơn gói “Hoàn vốn nhanh”?</p>
                      <p className="mt-1">
                        Mục tiêu “Tiết kiệm tối đa” ưu tiên mức tiết kiệm hàng tháng cao nhất nên hệ thống thường chọn bộ lưu điện lớn hơn (
                        {selectedPlan.batteryKwh} kWh). Vì vậy chi phí đầu tư ban đầu sẽ cao hơn phương án “Hoàn vốn nhanh” (thường chọn{" "}
                        {fastestPlan.batteryKwh} kWh) để rút ngắn thời gian hoàn vốn.
                      </p>
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
