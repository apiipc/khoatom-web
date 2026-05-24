import {
  Activity,
  ClipboardCheck,
  MapPin,
  Phone,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type ProcessStepItem = {
  stepNumber: number;
  title: string;
  description?: string;
  icon?: string;
};

const ICONS: Record<string, LucideIcon> = {
  phone: Phone,
  search: MapPin,
  wrench: Wrench,
  hand: ClipboardCheck,
  chart: Activity,
  zap: Zap,
};

function StepIcon({ icon }: { icon?: string }) {
  const Icon = ICONS[icon || "zap"] || Zap;
  return <Icon className="h-5 w-5" aria-hidden />;
}

function padStep(n: number) {
  return String(n).padStart(2, "0");
}

function SectionHeading({ subtitle }: { subtitle?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <h2 className="section-title mb-2">QUY TRÌNH BẢO TRÌ</h2>
      {subtitle ? (
        <p className="mb-10 text-center text-sm text-gray-500">{subtitle}</p>
      ) : (
        <div className="mb-10" />
      )}
    </div>
  );
}

/** A — Timeline ngang có đường nối */
export function ProcessVariantA({ steps }: { steps: ProcessStepItem[] }) {
  return (
    <section className="scroll-mt-24 bg-gradient-to-b from-slate-50 to-white py-14">
      <SectionHeading subtitle="5 bước chuyên nghiệp — minh bạch từng giai đoạn" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative">
          <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-khoatom-green via-khoatom-blue to-khoatom-red lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => (
              <div key={step.stepNumber} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-khoatom-blue text-lg font-black text-white shadow-lg ring-4 ring-white">
                  {padStep(step.stepNumber)}
                </div>
                <div className="mb-3 inline-flex rounded-lg bg-khoatom-green/10 p-2.5 text-khoatom-green">
                  <StepIcon icon={step.icon} />
                </div>
                <p className="text-sm font-bold text-khoatom-blue">{step.title}</p>
                {step.description && <p className="mt-1 text-xs text-gray-500">{step.description}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** B — Thẻ card + mũi tên */
export function ProcessVariantB({ steps }: { steps: ProcessStepItem[] }) {
  return (
    <section className="scroll-mt-24 py-14">
      <SectionHeading subtitle="Quy trình rõ ràng, dễ theo dõi" />
      <div className="mx-auto flex max-w-7xl flex-wrap items-stretch justify-center gap-4 px-4">
        {steps.map((step, i) => (
          <div key={step.stepNumber} className="flex items-center gap-3">
            <div className="group w-[160px] rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-black text-khoatom-green">{padStep(step.stepNumber)}</span>
                <div className="rounded-lg bg-khoatom-blue/10 p-2 text-khoatom-blue">
                  <StepIcon icon={step.icon} />
                </div>
              </div>
              <p className="text-sm font-bold leading-snug text-khoatom-blue">{step.title}</p>
              {step.description && <p className="mt-2 text-xs text-gray-500">{step.description}</p>}
            </div>
            {i < steps.length - 1 && (
              <span className="hidden text-2xl font-light text-khoatom-green lg:inline" aria-hidden>
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/** C — Vòng tròn nâng cấp + connector */
export function ProcessVariantC({ steps }: { steps: ProcessStepItem[] }) {
  return (
    <section className="scroll-mt-24 border-y border-gray-100 bg-gray-50 py-14">
      <SectionHeading />
      <p className="mx-auto -mt-6 mb-10 max-w-7xl px-4 text-center text-xs text-amber-700">
        Gần bản hiện tại — thêm icon đúng, đường nối, hover
      </p>
      <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-6 px-4 md:gap-4 lg:gap-2">
        {steps.map((step, i) => (
          <div key={step.stepNumber} className="flex items-center">
            <div className="group flex w-[130px] flex-col items-center text-center">
              <div className="relative mb-3">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-khoatom-green/30 to-khoatom-blue/20 opacity-0 transition group-hover:opacity-100" />
                <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border-[3px] border-khoatom-blue bg-white shadow-md">
                  <span className="text-xl font-black text-khoatom-blue">{padStep(step.stepNumber)}</span>
                </div>
              </div>
              <div className="mb-2 text-khoatom-green">
                <StepIcon icon={step.icon} />
              </div>
              <p className="text-sm font-semibold text-khoatom-blue">{step.title}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="mx-1 hidden h-px w-6 bg-gradient-to-r from-khoatom-green to-khoatom-blue lg:block" aria-hidden />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/** D — Navy strip B2B */
export function ProcessVariantD({ steps }: { steps: ProcessStepItem[] }) {
  return (
    <section className="relative scroll-mt-24 overflow-hidden bg-khoatom-navy py-14 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4">
        <h2 className="mb-2 text-center text-2xl font-black md:text-3xl">QUY TRÌNH BẢO TRÌ</h2>
        <p className="mb-10 text-center text-sm text-blue-100/90">Từ tiếp nhận đến giám sát — một quy trình khép kín</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-white/15">
          {steps.map((step) => (
            <div key={step.stepNumber} className="relative px-2 text-center lg:px-4 lg:text-left">
              <span className="mb-2 block text-4xl font-black text-white/15 lg:text-5xl">{padStep(step.stepNumber)}</span>
              <div className="mb-3 inline-flex rounded-full bg-khoatom-green/20 p-2 text-khoatom-green">
                <StepIcon icon={step.icon} />
              </div>
              <p className="text-sm font-bold leading-snug">{step.title}</p>
              {step.description && <p className="mt-1 text-xs text-blue-100/75">{step.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
