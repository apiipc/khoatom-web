"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { formatVnd } from "@/lib/utils";

export function QuickEstimator() {
  const [area, setArea] = useState("");
  const [bill, setBill] = useState("");
  const [result, setResult] = useState<{ kwp: string; savings: string } | null>(null);

  function estimate() {
    const m2 = Number(area) || 50;
    const vnd = Number(bill) || 2000000;
    const kwp = Math.min(50, Math.round((m2 / 6) * 10) / 10);
    const savings = Math.round(vnd * 0.85);
    setResult({
      kwp: `${kwp} kWp`,
      savings: formatVnd(savings) + "/tháng",
    });
  }

  return (
    <div className="rounded-xl border-2 border-khoatom-green/30 bg-green-50/50 p-5">
      <h3 className="mb-4 flex items-center gap-2 font-bold text-khoatom-dark">
        <Calculator className="h-5 w-5 text-khoatom-green" />
        Công cụ ước tính nhanh
      </h3>
      <div className="space-y-3">
        <label className="block text-xs font-medium text-gray-600">
          Diện tích mái khả dụng (m²)
          <input
            type="number"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            placeholder="VD: 80"
          />
        </label>
        <label className="block text-xs font-medium text-gray-600">
          Hóa đơn điện trung bình/tháng (VNĐ)
          <input
            type="number"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
            placeholder="VD: 2500000"
          />
        </label>
        <select className="w-full rounded-lg border px-3 py-2 text-sm">
          <option>Mục tiêu đầu tư: Tiết kiệm tối đa</option>
          <option>Hoàn vốn nhanh</option>
          <option>Có pin lưu trữ</option>
        </select>
        <button
          type="button"
          onClick={estimate}
          className="w-full rounded-lg bg-khoatom-green py-3 font-bold text-white hover:bg-green-600"
        >
          Ước tính ngay
        </button>
        {result && (
          <div className="rounded-lg bg-white p-3 text-sm">
            <p>
              Công suất đề xuất: <strong className="text-khoatom-blue">{result.kwp}</strong>
            </p>
            <p>
              Tiết kiệm ước tính: <strong className="text-khoatom-green">{result.savings}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
