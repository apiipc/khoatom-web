"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone } from "lucide-react";
import type { NavItem, SiteSettings } from "@prisma/client";
import { resolveNavHref } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Header({
  settings,
  navItems,
  activeNavLabel,
}: {
  settings: SiteSettings;
  navItems: NavItem[];
  /** Gạch chân menu theo nhãn (VD: "Dịch vụ" trên trang thông số) */
  activeNavLabel?: string;
}) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src={settings.logoUrl} alt={settings.brandName} width={52} height={52} className="h-12 w-12 object-contain" />
          <span className="text-2xl font-black tracking-wide text-khoatom-red">{settings.brandName}</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => {
            const href = resolveNavHref(item.label, item.href);
            const active =
              (activeNavLabel && item.label === activeNavLabel) ||
              pathname === href ||
              (item.label === "Dịch vụ" && (pathname === "/dich-vu" || pathname === "/thong-so")) ||
              (href !== "/" && !href.includes("#") && pathname.startsWith(href));
            return (
              <Link
                key={item.id}
                href={href}
                className={cn(
                  "flex items-center gap-0.5 text-sm font-medium transition-colors",
                  active ? "border-b-2 border-khoatom-blue pb-0.5 text-khoatom-blue" : "text-gray-700 hover:text-khoatom-blue"
                )}
              >
                {item.label}
                {item.label === "Dịch vụ" && <ChevronDown className="h-3.5 w-3.5" />}
              </Link>
            );
          })}
        </nav>

        <a
          href={`tel:${settings.phone1.replace(/\./g, "")}`}
          className="inline-flex items-center gap-2 rounded-full bg-khoatom-blue px-5 py-2.5 text-sm font-bold text-white hover:bg-khoatom-navy"
        >
          <Phone className="h-4 w-4" />
          {settings.ctaText}
        </a>
      </div>
    </header>
  );
}
