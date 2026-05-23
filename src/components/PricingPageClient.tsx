"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import type { ComparisonRow, PricingPackage } from "@prisma/client";
import { parseLines } from "@/lib/parse";
import { cn } from "@/lib/utils";

export function PricingPageClient({
  packages,
  comparisonRows,
}: {
  packages: PricingPackage[];
  comparisonRows: ComparisonRow[];
}) {
  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={cn(
              "relative rounded-xl border bg-white p-5 shadow-sm",
              pkg.popular && "border-khoatom-green ring-2 ring-khoatom-green/30"
            )}
          >
            {pkg.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-khoatom-green px-3 py-0.5 text-xs font-bold text-white">
                PHỔ BIẾN NHẤT
              </span>
            )}
            <div className="relative mb-3 h-24 overflow-hidden rounded-lg bg-gradient-to-br from-amber-100 to-blue-100">
              {pkg.imageUrl && <Image src={pkg.imageUrl} alt="" fill className="object-cover" />}
            </div>
            <h3 className="font-black text-khoatom-blue">{pkg.name}</h3>
            <p className="text-sm text-gray-500">Công suất: {pkg.kwp}</p>
            <p className="mt-1 text-sm text-khoatom-green">Tiết kiệm {pkg.savings}</p>
            <ul className="mt-4 space-y-1">
              {parseLines(pkg.features).map((f) => (
                <li key={f} className="flex items-start gap-2 text-xs text-gray-600">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-khoatom-green" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xl font-black text-khoatom-red">{pkg.price}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[600px] text-sm">
          <thead>
            <tr className="bg-khoatom-blue text-white">
              <th className="p-3 text-left">Hạng mục</th>
              <th className="p-3">Gói 1</th>
              <th className="p-3">Gói 2</th>
              <th className="p-3">Gói 3</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, i) => (
              <tr key={row.id} className={i % 2 ? "bg-gray-50" : "bg-white"}>
                <td className="p-3 font-medium">{row.category}</td>
                <td className="p-3 text-center">{row.col1}</td>
                <td className="p-3 text-center">{row.col2}</td>
                <td className={cn("p-3 text-center", row.category.toLowerCase().includes("giá") && "font-black text-khoatom-red")}>
                  {row.col3}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
