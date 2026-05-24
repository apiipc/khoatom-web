import { Award, Clock, Gauge, ShieldCheck, TrendingDown, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type BenefitItem = { value: string; label: string };

const ICONS: Record<string, LucideIcon> = {
  "Tiết kiệm chi phí": TrendingDown,
  "Vận hành ổn định": ShieldCheck,
  "Bảo trì chuyên nghiệp": Clock,
  "Hiệu suất tối ưu": Gauge,
  "Bảo hành dài hạn": Award,
};

function BenefitIcon({ label }: { label: string }) {
  const Icon = ICONS[label] || Zap;
  return <Icon className="h-6 w-6" aria-hidden />;
}

function SectionHeading({ subtitle }: { subtitle?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="section-title mb-2">LỢI ÍCH VƯỢT TRỘI KHI CHỌN KHOATOM</h2>
      {subtitle ? (
        <p className="mb-10 text-center text-sm text-gray-500">{subtitle}</p>
      ) : (
        <div className="mb-10" />
      )}
    </div>
  );
}

export function BenefitsVariantA({ items }: { items: BenefitItem[] }) {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-14">
      <SectionHeading subtitle="Con số nói thay lời cam kết" />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((b) => (
          <div
            key={b.label}
            className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-khoatom-green via-khoatom-blue to-khoatom-red opacity-80" />
            <div className="mb-4 inline-flex rounded-xl bg-khoatom-blue/10 p-3 text-khoatom-blue">
              <BenefitIcon label={b.label} />
            </div>
            <p className="text-2xl font-black leading-tight text-khoatom-blue">{b.value}</p>
            <p className="mt-2 text-sm font-medium text-gray-600">{b.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BenefitsVariantB({ items }: { items: BenefitItem[] }) {
  return (
    <section className="relative overflow-hidden bg-khoatom-navy py-14 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4">
        <h2 className="mb-2 text-center text-2xl font-black md:text-3xl">LỢI ÍCH VƯỢT TRỘI KHI CHỌN KHOATOM</h2>
        <p className="mb-10 text-center text-sm text-blue-100/90">Giải pháp năng lượng bền vững — hiệu quả đo được</p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-white/15">
          {items.map((b) => (
            <div key={b.label} className="text-center lg:px-4 lg:text-left">
              <div className="mb-3 flex items-center justify-center gap-2 text-khoatom-green lg:justify-start">
                <BenefitIcon label={b.label} />
                <span className="text-xs font-bold uppercase tracking-wider text-blue-100/80">{b.label}</span>
              </div>
              <p className="text-3xl font-black">{b.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BenefitsVariantC({ items }: { items: BenefitItem[] }) {
  return (
    <section className="border-y border-gray-100 bg-white py-14">
      <SectionHeading />
      <p className="mx-auto -mt-6 mb-10 max-w-7xl px-4 text-center text-xs text-amber-700">
        Gần giống bản đang chạy — chỉ làm đẹp hơn
      </p>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 px-4 md:grid-cols-5 md:gap-6">
        {items.map((b) => (
          <div key={b.label} className="group text-center">
            <div className="relative mx-auto mb-4 flex h-[5.5rem] w-[5.5rem] items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-khoatom-green/20 to-khoatom-blue/10 transition group-hover:scale-105" />
              <div className="absolute inset-1 rounded-full border-[3px] border-khoatom-green bg-white shadow-md ring-4 ring-khoatom-green/10 group-hover:ring-khoatom-green/25" />
              <span className="relative z-10 px-1 text-center text-base font-black leading-tight text-khoatom-green md:text-lg">
                {b.value}
              </span>
            </div>
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-khoatom-blue/10 text-khoatom-blue">
              <BenefitIcon label={b.label} />
            </div>
            <p className="text-sm font-semibold text-gray-700">{b.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BenefitsVariantD({ items }: { items: BenefitItem[] }) {
  return (
    <section className="py-14">
      <SectionHeading subtitle="Cam kết hiệu suất & dịch vụ" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
          <div className="grid divide-y md:grid-cols-5 md:divide-x md:divide-y-0">
            {items.map((b, i) => (
              <div
                key={b.label}
                className={`flex flex-col items-center gap-2 px-4 py-8 text-center ${i % 2 === 0 ? "bg-gray-50/80" : "bg-white"}`}
              >
                <div className="rounded-full bg-khoatom-green/15 p-2.5 text-khoatom-green">
                  <BenefitIcon label={b.label} />
                </div>
                <p className="text-2xl font-black text-khoatom-blue md:text-3xl">{b.value}</p>
                <p className="max-w-[140px] text-xs font-semibold uppercase tracking-wide text-gray-500">{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
