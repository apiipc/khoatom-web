const HIGHLIGHT = "BỀN VỮNG";

export function HeroTitle({ blue, red }: { blue: string; red: string }) {
  const parts = red.split(HIGHLIGHT);
  const hasHighlight = parts.length > 1;

  return (
    <h1 className="mb-4 text-3xl font-black leading-[1.2] md:text-4xl lg:text-5xl">
      <span className="block text-blue-200">{blue}</span>
      {hasHighlight ? (
        <span className="mt-2 block text-khoatom-red">
          {parts[0]}
          <span className="text-khoatom-green underline decoration-khoatom-green/40 decoration-4 underline-offset-4">
            {HIGHLIGHT}
          </span>
          {parts.slice(1).join(HIGHLIGHT)}
        </span>
      ) : (
        <span className="mt-2 block text-khoatom-red">{red}</span>
      )}
    </h1>
  );
}
