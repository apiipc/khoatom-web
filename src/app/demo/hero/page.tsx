import Link from "next/link";
import {
  HeroTitleVariantA,
  HeroTitleVariantB,
  HeroTitleVariantC,
  HeroTitleVariantD,
} from "@/components/demo/HeroTitleVariants";

export default function HeroTitleDemoPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600">Demo — chưa lên production</p>
            <h1 className="text-lg font-black text-khoatom-blue">Hero headline — Stitch + local variants</h1>
            <p className="mt-1 text-xs text-gray-500">
              Stitch project <code className="rounded bg-gray-100 px-1">8709427185211495170</code> · Screen{" "}
              <code className="rounded bg-gray-100 px-1">1b97e282…</code>
            </p>
          </div>
          <Link href="/" className="text-sm font-semibold text-khoatom-blue hover:underline">
            ← Trang chủ
          </Link>
        </div>
      </header>

      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-3">
          {(["a", "b", "c", "d"] as const).map((id) => (
            <a
              key={id}
              href={`#variant-${id}`}
              className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-khoatom-green hover:text-khoatom-green"
            >
              Variant {id.toUpperCase()}
            </a>
          ))}
        </div>
      </nav>

      <div id="variant-a">
        <HeroTitleVariantA />
      </div>
      <div id="variant-b">
        <HeroTitleVariantB />
      </div>
      <div id="variant-c">
        <HeroTitleVariantC />
      </div>
      <div id="variant-d">
        <HeroTitleVariantD />
      </div>

      <footer className="px-4 py-10 text-center text-sm text-gray-600">
        <p>Chọn A/B/C/D (hoặc mix), báo lại để đưa vào hero trang chủ.</p>
        <p className="mt-1 text-xs text-gray-400">Nội dung giữ nguyên: dòng xanh + dòng đỏ như CMS.</p>
      </footer>
    </div>
  );
}
