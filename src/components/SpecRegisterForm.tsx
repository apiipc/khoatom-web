"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

export function SpecRegisterForm({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    company: "",
    address: "",
    capacity: "",
  });
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setSent(true);
      setForm({ fullName: "", phone: "", email: "", company: "", address: "", capacity: "" });
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border-2 border-khoatom-blue/30 bg-white shadow-md">
      <div className="bg-khoatom-navy px-4 py-3.5 text-center text-[13px] font-bold leading-snug text-white">
        KHẢO SÁT & TƯ VẤN KỸ THUẬT MIỄN PHÍ
      </div>
      {sent ? (
        <p className="bg-green-50 p-6 text-center text-sm font-medium text-khoatom-green">
          Đã gửi đăng ký! Chúng tôi sẽ liên hệ sớm.
        </p>
      ) : (
        <form className="space-y-2.5 bg-[#f8fafc] p-4" onSubmit={submit}>
          {(
            [
              ["fullName", "Họ và tên"],
              ["phone", "Số điện thoại"],
              ["email", "Email"],
              ["company", "Tên doanh nghiệp"],
              ["address", "Địa chỉ dự án"],
            ] as const
          ).map(([key, label]) => (
            <input
              key={key}
              placeholder={label}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm placeholder:text-gray-400"
              required={key === "phone"}
            />
          ))}
          <select
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
            className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-600"
          >
            <option value="">Công suất dự kiến (kWp)</option>
            <option>100 – 300 kWp</option>
            <option>300 – 500 kWp</option>
            <option>500+ kWp</option>
          </select>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-khoatom-red py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow hover:bg-red-700"
          >
            ĐĂNG KÝ NGAY <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}
      <div className="space-y-1 border-t border-gray-100 bg-white px-4 py-4 text-center">
        <p className="text-lg font-black text-khoatom-red">{settings.phone1}</p>
        <p className="text-lg font-black text-khoatom-red">{settings.phone2}</p>
        <p className="text-sm text-gray-600">{settings.email}</p>
        <p className="text-sm font-medium text-khoatom-blue">{settings.website}</p>
      </div>
    </div>
  );
}
