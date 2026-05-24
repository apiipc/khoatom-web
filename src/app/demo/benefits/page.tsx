import Link from "next/link";
import {
  BenefitsVariantA,
  BenefitsVariantB,
  BenefitsVariantC,
  BenefitsVariantD,
  type BenefitItem,
} from "@/components/demo/BenefitsVariants";

const SAMPLE: BenefitItem[] = [
  { value: "20% - 30%", label: "Tiết kiệm chi phí" },
  { value: "99.5%", label: "Vận hành ổn định" },
  { value: "24/7", label: "Bảo trì chuyên nghiệp" },
  { value: "> 85%", label: "Hiệu suất tối ưu" },
  { value: "5 - 10 năm", label: "Bảo hành dài hạn" },
];

const VARIANTS = [
  { id: "a", label: "A — Card grid", desc: "Thẻ có icon, thanh gradient, hover nhẹ" },
  { id: "b", label: "B — Navy strip", desc: "Nền navy B2B cao cấp, số lớn" },
  { id: "c", label: "C — Vòng tròn nâng cấp", desc: "Gần bản hiện tại, làm đẹp hơn" },
  { id: "d", label: "D — Stat bar", desc: "Khung bo góc, chia cột rõ ràng" },
] as const;

export default function BenefitsDemoPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Demo — chưa lên production</p>
            <h1 className="text-lg font-black text-khoatom-blue">Thiết kế lại: Lợi ích Khoatom</h1>
          </div>
          <Link href="/" className="text-sm font-semibold text-khoatom-blue hover:underline">
            ← Về trang chủ
          </Link>
        </div>
      </header>

      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-3">
          {VARIANTS.map((v) => (
            <a
              key={v.id}
              href={`#variant-${v.id}`}
              className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-khoatom-green hover:text-khoatom-green"
            >
              {v.label}
            </a>
          ))}
        </div>
      </nav>

      {VARIANTS.map((v) => (
        <div key={v.id} id={`variant-${v.id}`} className="border-b-8 border-gray-200">
          <div className="bg-gray-800 px-4 py-3 text-white">
            <p className="mx-auto max-w-7xl text-sm font-bold">{v.label}</p>
            <p className="mx-auto max-w-7xl text-xs text-gray-300">{v.desc}</p>
          </div>
          {v.id === "a" && <BenefitsVariantA items={SAMPLE} />}
          {v.id === "b" && <BenefitsVariantB items={SAMPLE} />}
          {v.id === "c" && <BenefitsVariantC items={SAMPLE} />}
          {v.id === "d" && <BenefitsVariantD items={SAMPLE} />}
        </div>
      ))}

      <footer className="px-4 py-10 text-center text-sm text-gray-600">
        <p>Chọn variant bạn thích (A/B/C/D), báo lại để đưa vào trang chủ.</p>
        <p className="mt-1 text-xs text-gray-400">Chưa deploy lên Vercel.</p>
      </footer>
    </div>
  );
}
