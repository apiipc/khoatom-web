import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  Factory,
  Home,
  Leaf,
  Monitor,
  Phone,
  Shield,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactBox } from "@/components/ContactBox";
import { HomeHashRedirect } from "@/components/HomeHashRedirect";
import { getSiteData, parseHighlights } from "@/lib/data";

export const dynamic = "force-dynamic";

const serviceIcons: Record<string, ReactNode> = {
  home: <Home className="h-8 w-8" />,
  wrench: <Wrench className="h-8 w-8" />,
  monitor: <Monitor className="h-8 w-8" />,
  farm: <Sun className="h-8 w-8" />,
};

export default async function HomePage() {
  const data = await getSiteData();
  if (!data.settings) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8 text-center">
        <p>
          Chưa có dữ liệu. Chạy: <code className="rounded bg-gray-100 px-2">npm run db:push && npm run db:seed</code>
        </p>
      </div>
    );
  }

  const s = data.settings;
  const highlights = parseHighlights(s.heroHighlights);

  return (
    <>
      <HomeHashRedirect />
      <Header settings={s} navItems={data.navItems} />

      <section className="relative min-h-[520px] overflow-hidden">
        <Image src={s.heroImage} alt="" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <div className="max-w-2xl text-white">
            <h1 className="mb-4 text-3xl font-black leading-tight md:text-4xl lg:text-5xl">
              <span className="text-blue-200">{s.heroTitleBlue}</span>
              <br />
              <span className="text-khoatom-red">{s.heroTitleRed}</span>
            </h1>
            {s.heroSubtitle && <p className="mb-6 text-blue-100">{s.heroSubtitle}</p>}
            <ul className="mb-8 space-y-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm md:text-base">
                  <CheckCircle className="h-5 w-5 shrink-0 text-khoatom-green" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link href="/dich-vu" className="inline-flex items-center gap-2 rounded-lg bg-khoatom-blue px-6 py-3 font-bold text-white hover:bg-khoatom-navy">
                Xem giải pháp <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${s.phone1.replace(/\./g, "")}`} className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-white/10 px-6 py-3 font-bold text-white backdrop-blur hover:bg-white/20">
                <Phone className="h-4 w-4" /> Liên hệ ngay
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="dich-vu" className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="section-title mb-10">DỊCH VỤ CỦA CHÚNG TÔI</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.services.map((svc) => (
              <div key={svc.id} className="group overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
                <div className="relative h-36 bg-gradient-to-br from-blue-100 to-blue-50">
                  {svc.imageUrl ? (
                    <Image src={svc.imageUrl} alt="" fill className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-khoatom-blue opacity-30">
                      {serviceIcons[svc.icon] || serviceIcons.home}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="mb-3 text-khoatom-blue">{serviceIcons[svc.icon] || serviceIcons.home}</div>
                  <h3 className="font-bold text-khoatom-blue">{svc.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{svc.description}</p>
                  <Link href="/dich-vu" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-khoatom-blue hover:underline">
                    Tìm hiểu thêm <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="section-title mb-10">LỢI ÍCH VƯỢT TRỘI KHI CHỌN KHOATOM</h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
            {data.benefits.map((b) => (
              <div key={b.id} className="text-center">
                <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full border-4 border-khoatom-green bg-white shadow">
                  <span className="text-lg font-black text-khoatom-green">{b.value}</span>
                </div>
                <p className="text-sm font-medium text-gray-700">{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="du-an" className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="mb-4 font-black text-khoatom-blue">DỰ ÁN TIÊU BIỂU</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {data.projects.map((p) => (
                <div key={p.id} className="overflow-hidden rounded-lg border bg-gray-100">
                  <div className="relative aspect-video">
                    {p.imageUrl ? (
                      <Image src={p.imageUrl} alt={p.title} fill className="object-cover" />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-slate-300 to-slate-400" />
                    )}
                  </div>
                  <p className="p-2 text-xs font-semibold">{p.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="bao-tri" className="lg:col-span-4">
            <h3 className="mb-6 font-black text-khoatom-blue">QUY TRÌNH BẢO TRÌ</h3>
            <div className="flex flex-wrap gap-4">
              {data.processSteps.map((step) => (
                <div key={step.id} className="flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-khoatom-blue text-sm font-bold text-white">
                    {String(step.stepNumber).padStart(2, "0")}
                  </div>
                  <Zap className="my-2 h-5 w-5 text-khoatom-green" />
                  <p className="max-w-[90px] text-xs font-medium">{step.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="lien-he" className="lg:col-span-3">
            <ContactBox settings={s} />
          </div>
        </div>
      </section>

      <section id="gioi-thieu" className="bg-khoatom-blue py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 text-center">
          {[
            { icon: Zap, text: "Giải pháp tối ưu – Hiệu quả cao" },
            { icon: Building2, text: "Thi công chuyên nghiệp" },
            { icon: Shield, text: "Vận hành bền vững" },
            { icon: Factory, text: "Đồng hành dài lâu" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon className="h-6 w-6 text-khoatom-green" />
              <span className="font-semibold">{text}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer settings={s} navItems={data.navItems} />
    </>
  );
}
