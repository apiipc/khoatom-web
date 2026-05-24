import Link from "next/link";
import {
  ProcessVariantA,
  ProcessVariantB,
  ProcessVariantC,
  ProcessVariantD,
  type ProcessStepItem,
} from "@/components/demo/ProcessStepsVariants";

const SAMPLE: ProcessStepItem[] = [
  { stepNumber: 1, title: "Tiếp nhận yêu cầu", icon: "phone", description: "Hotline & email 24/7" },
  { stepNumber: 2, title: "Khảo sát hiện trường", icon: "search", description: "Đánh giá hệ thống tại chỗ" },
  { stepNumber: 3, title: "Bảo trì & sửa chữa", icon: "wrench", description: "Xử lý sự cố chuyên nghiệp" },
  { stepNumber: 4, title: "Bàn giao & hướng dẫn", icon: "hand", description: "Hướng dẫn vận hành an toàn" },
  { stepNumber: 5, title: "Giám sát vận hành", icon: "chart", description: "Theo dõi hiệu suất liên tục" },
];

const VARIANTS = [
  { id: "a", label: "A — Timeline", desc: "Đường nối gradient, số tròn, icon xanh" },
  { id: "b", label: "B — Card + mũi tên", desc: "Thẻ trắng, số + icon, mũi tên nối bước" },
  { id: "c", label: "C — Vòng tròn nâng cấp", desc: "Gần bản hiện tại, thêm connector & hover" },
  { id: "d", label: "D — Navy strip", desc: "Nền navy B2B, số watermark lớn" },
] as const;

export default function ProcessDemoPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Demo — chưa lên production</p>
            <h1 className="text-lg font-black text-khoatom-blue">Thiết kế lại: Quy trình bảo trì</h1>
          </div>
          <Link href="/#bao-tri" className="text-sm font-semibold text-khoatom-blue hover:underline">
            ← Xem bản hiện tại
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
          {v.id === "a" && <ProcessVariantA steps={SAMPLE} />}
          {v.id === "b" && <ProcessVariantB steps={SAMPLE} />}
          {v.id === "c" && <ProcessVariantC steps={SAMPLE} />}
          {v.id === "d" && <ProcessVariantD steps={SAMPLE} />}
        </div>
      ))}

      <footer className="px-4 py-10 text-center text-sm text-gray-600">
        <p>Chọn variant bạn thích (A/B/C/D), báo lại để đưa vào trang chủ.</p>
        <p className="mt-1 text-xs text-gray-400">Chưa deploy lên Vercel.</p>
      </footer>
    </div>
  );
}
