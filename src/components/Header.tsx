"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import type { NavItem, SiteSettings } from "@prisma/client";
import { getHashFromHref, resolveNavHref } from "@/lib/nav";
import { scrollToSectionId } from "@/components/HashScrollHandler";
import { cn } from "@/lib/utils";

function NavLink({
  item,
  pathname,
  urlHash,
  activeNavLabel,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  urlHash: string;
  activeNavLabel?: string;
  onNavigate?: () => void;
}) {
  const href = resolveNavHref(item.label, item.href);
  const hashId = getHashFromHref(href);
  const isHome = item.label === "Trang chủ";

  const active =
    (activeNavLabel && item.label === activeNavLabel) ||
    (isHome && pathname === "/" && !urlHash) ||
    (item.label === "Dịch vụ" && pathname === "/dich-vu") ||
    (item.label === "Báo giá" && pathname === "/bao-gia") ||
    (hashId && pathname === "/" && urlHash === `#${hashId}`);

  const className = cn(
    "block py-2 text-sm font-medium transition-colors lg:inline-block lg:py-0",
    active ? "text-khoatom-blue lg:border-b-2 lg:border-khoatom-blue lg:pb-0.5" : "text-gray-700 hover:text-khoatom-blue",
  );

  // Mục có # trên trang chủ: cuộn tại chỗ, không chặn điều hướng sang trang khác
  if (hashId && pathname === "/") {
    return (
      <a
        href={href}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          onNavigate?.();
          scrollToSectionId(hashId);
        }}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={() => onNavigate?.()}>
      {item.label}
    </Link>
  );
}

export function Header({
  settings,
  navItems,
  activeNavLabel,
}: {
  settings: SiteSettings;
  navItems: NavItem[];
  activeNavLabel?: string;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [urlHash, setUrlHash] = useState("");

  useEffect(() => {
    const sync = () => setUrlHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  const sortedNav = [...navItems].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2" onClick={() => setMenuOpen(false)}>
          <Image src={settings.logoUrl} alt={settings.brandName} width={52} height={52} className="h-12 w-12 object-contain" />
          <span className="text-2xl font-black tracking-wide text-khoatom-red">{settings.brandName}</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {sortedNav.map((item) => (
            <NavLink
              key={item.id}
              item={item}
              pathname={pathname}
              urlHash={urlHash}
              activeNavLabel={activeNavLabel}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${settings.phone1.replace(/\./g, "")}`}
            className="inline-flex items-center gap-2 rounded-full bg-khoatom-blue px-4 py-2 text-sm font-bold text-white hover:bg-khoatom-navy lg:px-5 lg:py-2.5"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">{settings.ctaText}</span>
          </a>
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t bg-white px-4 py-3 lg:hidden">
          {sortedNav.map((item) => (
            <NavLink
              key={item.id}
              item={item}
              pathname={pathname}
              urlHash={urlHash}
              activeNavLabel={activeNavLabel}
              onNavigate={() => setMenuOpen(false)}
            />
          ))}
        </nav>
      )}
    </header>
  );
}
