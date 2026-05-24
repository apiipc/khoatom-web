const LINE_BLUE = "GIẢI PHÁP ĐIỆN MẶT TRỜI ÁP MÁI";
const LINE_RED = "& NĂNG LƯỢNG BỀN VỮNG CHO DOANH NGHIỆP";

function HeroPreview({
  label,
  desc,
  children,
}: {
  label: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b-8 border-gray-200">
      <div className="bg-gray-800 px-4 py-3 text-white">
        <p className="mx-auto max-w-7xl text-sm font-bold">{label}</p>
        <p className="mx-auto max-w-7xl text-xs text-gray-300">{desc}</p>
      </div>
      <section className="relative min-h-[320px] overflow-hidden bg-slate-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 lg:py-20">
          <div className="max-w-2xl">{children}</div>
        </div>
      </section>
    </div>
  );
}

/** A — Gốc, typography nâng cấp (gần bản hiện tại) */
export function HeroTitleVariantA() {
  return (
    <HeroPreview label="A — Classic nâng cấp" desc="Giống hiện tại, chữ rõ hơn, tracking tốt hơn">
      <h1 className="mb-4 text-3xl font-black leading-[1.15] tracking-tight md:text-4xl lg:text-5xl">
        <span className="text-blue-200">{LINE_BLUE}</span>
        <br />
        <span className="text-khoatom-red">{LINE_RED}</span>
      </h1>
    </HeroPreview>
  );
}

/** B — Thanh gradient dưới dòng 1 (Stitch-inspired) */
export function HeroTitleVariantB() {
  return (
    <HeroPreview label="B — Gradient accent" desc="Thanh xanh–đỏ dưới dòng 1, chuyên nghiệp B2B">
      <h1 className="mb-4 space-y-3">
        <span className="block text-3xl font-black uppercase leading-tight tracking-tight text-blue-200 md:text-4xl lg:text-[2.75rem]">
          {LINE_BLUE}
        </span>
        <span className="block h-1 w-24 rounded-full bg-gradient-to-r from-khoatom-red via-khoatom-blue to-khoatom-green" />
        <span className="block text-2xl font-black uppercase leading-tight text-khoatom-red md:text-3xl lg:text-4xl">
          {LINE_RED}
        </span>
      </h1>
    </HeroPreview>
  );
}

/** C — Highlight từ khóa xanh (Stitch variant C) */
export function HeroTitleVariantC() {
  return (
    <HeroPreview label="C — Highlight xanh" desc="Nhấn BỀN VỮNG màu xanh lá thương hiệu">
      <h1 className="mb-4 text-3xl font-black leading-[1.2] md:text-4xl lg:text-5xl">
        <span className="block text-blue-200">{LINE_BLUE}</span>
        <span className="mt-2 block text-khoatom-red">
          & NĂNG LƯỢNG{" "}
          <span className="text-khoatom-green underline decoration-khoatom-green/40 decoration-4 underline-offset-4">
            BỀN VỮNG
          </span>{" "}
          CHO DOANH NGHIỆP
        </span>
      </h1>
    </HeroPreview>
  );
}

/** D — Display lớn + viền chữ nhẹ (Stitch display style) */
export function HeroTitleVariantD() {
  return (
    <HeroPreview label="D — Display bold" desc="Chữ lớn, shadow nhẹ — nổi bật trên ảnh nền">
      <div className="mb-3 inline-block rounded border border-khoatom-green/40 bg-khoatom-green/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-khoatom-green">
        Khoatom Energy
      </div>
      <h1 className="mb-4">
        <span className="block text-[1.65rem] font-extrabold uppercase leading-none tracking-tight text-blue-200 drop-shadow-lg md:text-4xl lg:text-5xl">
          {LINE_BLUE}
        </span>
        <span className="mt-3 block text-2xl font-black uppercase leading-tight text-khoatom-red drop-shadow-md md:text-3xl lg:text-[2.5rem]">
          {LINE_RED}
        </span>
      </h1>
    </HeroPreview>
  );
}
