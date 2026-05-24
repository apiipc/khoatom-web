import {
  Activity,
  ClipboardCheck,
  MapPin,
  Phone,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  phone: Phone,
  search: MapPin,
  wrench: Wrench,
  hand: ClipboardCheck,
  chart: Activity,
  zap: Zap,
};

const TITLE_ICONS: Record<string, string> = {
  "Tiếp nhận yêu cầu": "phone",
  "Khảo sát hiện trường": "search",
  "Bảo trì & sửa chữa": "wrench",
  "Bàn giao & hướng dẫn": "hand",
  "Giám sát vận hành": "chart",
};

function StepIcon({ icon, title }: { icon?: string; title: string }) {
  const key = icon && icon !== "zap" ? icon : TITLE_ICONS[title] || "zap";
  const Icon = ICONS[key] || Zap;
  return <Icon className="h-5 w-5" aria-hidden />;
}

const TITLE_DESCRIPTIONS: Record<string, string> = {
  "Tiếp nhận yêu cầu": "Hotline & email 24/7",
  "Khảo sát hiện trường": "Đánh giá hệ thống tại chỗ",
  "Bảo trì & sửa chữa": "Xử lý sự cố chuyên nghiệp",
  "Bàn giao & hướng dẫn": "Hướng dẫn vận hành an toàn",
  "Giám sát vận hành": "Theo dõi hiệu suất liên tục",
};

function padStep(n: number) {
  return String(n).padStart(2, "0");
}

type ProcessStep = {
  id: string;
  stepNumber: number;
  title: string;
  description?: string | null;
  icon?: string;
};

export function ProcessSection({ steps }: { steps: ProcessStep[] }) {
  return (
    <section id="bao-tri" className="relative scroll-mt-24 overflow-hidden bg-khoatom-navy py-14 text-white">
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
            <div key={step.id} className="relative px-2 text-center lg:px-4 lg:text-left">
              <span className="mb-2 block text-4xl font-black text-white/15 lg:text-5xl">{padStep(step.stepNumber)}</span>
              <div className="mb-3 inline-flex rounded-full bg-khoatom-green/20 p-2 text-khoatom-green">
                <StepIcon icon={step.icon} title={step.title} />
              </div>
              <p className="text-sm font-bold leading-snug">{step.title}</p>
              {(step.description || TITLE_DESCRIPTIONS[step.title]) && (
                <p className="mt-1 text-xs text-blue-100/75">{step.description || TITLE_DESCRIPTIONS[step.title]}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
