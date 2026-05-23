"use client";

import { useState } from "react";
import { Save, Upload, Loader2 } from "lucide-react";
import Image from "next/image";

const SECTIONS: { title: string; fields: { key: string; label: string; type?: string }[] }[] = [
  {
    title: "Logo & ảnh banner",
    fields: [
      { key: "logoUrl", label: "Logo" },
      { key: "heroImage", label: "Ảnh Hero trang chủ" },
    ],
  },
  {
    title: "Thông tin công ty & liên hệ",
    fields: [
      { key: "companyName", label: "Tên công ty" },
      { key: "brandName", label: "Thương hiệu" },
      { key: "phone1", label: "Hotline 1" },
      { key: "phone2", label: "Hotline 2 / Zalo" },
      { key: "email", label: "Email" },
      { key: "address", label: "Địa chỉ" },
      { key: "website", label: "Website" },
      { key: "hours", label: "Giờ làm việc" },
    ],
  },
  {
    title: "Trang chủ – Hero",
    fields: [
      { key: "heroTitleBlue", label: "Tiêu đề (dòng xanh)" },
      { key: "heroTitleRed", label: "Tiêu đề (dòng đỏ)" },
      { key: "heroSubtitle", label: "Mô tả", type: "textarea" },
      { key: "heroHighlights", label: "Điểm nổi bật (phân cách dấu phẩy)" },
      { key: "tagline", label: "Tagline" },
      { key: "ctaText", label: "Nút CTA header" },
    ],
  },
  {
    title: "Trang báo giá",
    fields: [
      { key: "pricingHeroTitle", label: "Tiêu đề trang báo giá" },
      { key: "pricingHeroSubtitle", label: "Mô tả trang báo giá", type: "textarea" },
    ],
  },
  {
    title: "Trang thông số lắp đặt",
    fields: [
      { key: "specsHeroTitle", label: "Tiêu đề" },
      { key: "specsHeroSubtitle", label: "Mô tả", type: "textarea" },
    ],
  },
];

export function SettingsForm({ initial }: { initial: Record<string, unknown> }) {
  const [form, setForm] = useState<Record<string, unknown>>(initial);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function upload(file: File, key: string) {
    setUploadingKey(key);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd, credentials: "include" });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: (data as { error?: string }).error || "Upload thất bại" });
        return;
      }
      setForm((f) => ({ ...f, [key]: data.url }));
      setMessage({ type: "ok", text: "Đã tải ảnh. Bấm «Lưu» để áp dụng." });
    } catch {
      setMessage({ type: "err", text: "Không kết nối được máy chủ." });
    } finally {
      setUploadingKey(null);
    }
  }

  async function save() {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setMessage({ type: "err", text: (err as { error?: string }).error || "Lưu thất bại" });
        return;
      }
      const saved = await res.json();
      setForm(saved);
      setMessage({ type: "ok", text: "Đã lưu cài đặt." });
    } catch {
      setMessage({ type: "err", text: "Không kết nối được máy chủ." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-black text-khoatom-blue">Cài đặt chung & hình ảnh</h1>
        <button
          type="button"
          onClick={() => void save()}
          disabled={saving || !!uploadingKey}
          className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Đang lưu…" : "Lưu thay đổi"}
        </button>
      </div>

      {message && (
        <p
          className={`mb-4 rounded-lg px-4 py-2 text-sm ${
            message.type === "ok" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </p>
      )}

      {SECTIONS.map((sec) => (
        <div key={sec.title} className="mb-8 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-khoatom-dark">{sec.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {sec.fields.map((field) => (
              <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                <label className="mb-1 block text-sm font-medium">{field.label}</label>
                {(field.key === "logoUrl" || field.key === "heroImage") && form[field.key] ? (
                  <Image
                    src={String(form[field.key])}
                    alt=""
                    width={120}
                    height={80}
                    className="mb-2 rounded border object-cover"
                    unoptimized
                  />
                ) : null}
                {(field.key === "logoUrl" || field.key === "heroImage") && (
                  <label className="mb-2 flex cursor-pointer items-center gap-2 text-sm text-khoatom-blue">
                    {uploadingKey === field.key ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    {uploadingKey === field.key ? "Đang tải…" : "Tải ảnh lên"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={saving || !!uploadingKey}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void upload(f, field.key);
                        e.target.value = "";
                      }}
                    />
                  </label>
                )}
                {field.type === "textarea" ? (
                  <textarea
                    value={String(form[field.key] ?? "")}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    rows={3}
                  />
                ) : (
                  <input
                    value={String(form[field.key] ?? "")}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
