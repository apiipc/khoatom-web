import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@prisma/client";
import { GOOGLE_MAPS_URL } from "@/lib/maps";

export function ContactBox({ settings, title = "LIÊN HỆ TƯ VẤN MIỄN PHÍ" }: { settings: SiteSettings; title?: string }) {
  return (
    <div className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50 to-white p-6 shadow-sm">
      <h3 className="mb-4 text-center text-sm font-black text-khoatom-blue">{title}</h3>
      <div className="space-y-3 text-center">
        <a href={`tel:${settings.phone1.replace(/\./g, "")}`} className="flex items-center justify-center gap-2">
          <Phone className="h-5 w-5 text-khoatom-red" />
          <span className="text-xl font-black text-khoatom-red">{settings.phone1}</span>
        </a>
        <a href={`tel:${settings.phone2.replace(/\./g, "")}`} className="flex items-center justify-center gap-2">
          <Phone className="h-5 w-5 text-khoatom-red" />
          <span className="text-xl font-black text-khoatom-red">{settings.phone2}</span>
        </a>
        <p className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <Mail className="h-4 w-4" />
          {settings.email}
        </p>
        <p className="text-sm font-medium text-khoatom-blue">{settings.website}</p>
        <p className="text-xs text-gray-500">{settings.hours}</p>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center justify-center gap-1 text-xs font-semibold text-khoatom-blue hover:underline"
        >
          <MapPin className="h-3.5 w-3.5" />
          Xem trên Google Maps
        </a>
      </div>
    </div>
  );
}
