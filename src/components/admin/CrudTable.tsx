"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Save, X } from "lucide-react";

type Field = {
  key: string;
  label: string;
  type?: "text" | "number" | "textarea" | "boolean" | "image";
};

export function CrudTable({
  model,
  title,
  fields,
  defaults = {},
  initialItems = [],
}: {
  model: string;
  title: string;
  fields: Field[];
  defaults?: Record<string, unknown>;
  initialItems?: Record<string, unknown>[];
}) {
  const [items, setItems] = useState<Record<string, unknown>[]>(initialItems);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>(defaults);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/admin/${model}`, { credentials: "include" });
    if (res.ok) {
      setItems(await res.json());
    } else if (items.length === 0) {
      const err = await res.json().catch(() => ({}));
      flash("err", (err as { error?: string }).error || "Không tải được dữ liệu. Thử đăng nhập lại.");
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [model]);

  function flash(type: "ok" | "err", text: string) {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  }

  function startCreate() {
    setCreating(true);
    setEditing(null);
    setForm({ ...defaults });
    setMessage(null);
  }

  function startEdit(item: Record<string, unknown>) {
    setEditing(item);
    setCreating(false);
    setForm({ ...item });
    setMessage(null);
  }

  async function save() {
    const url = editing ? `/api/admin/${model}/${editing.id}` : `/api/admin/${model}`;
    const method = editing ? "PUT" : "POST";
    const data = { ...form };
    fields.forEach((f) => {
      if (f.type === "number" && data[f.key] !== undefined && data[f.key] !== "") {
        data[f.key] = Number(data[f.key]);
      }
      if (f.type === "boolean") data[f.key] = Boolean(data[f.key]);
    });
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      flash("err", (err as { error?: string }).error || "Lưu thất bại. Kiểm tra dữ liệu và thử lại.");
      return;
    }
    flash("ok", "Đã lưu thành công.");
    setCreating(false);
    setEditing(null);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Xóa mục này?")) return;
    const res = await fetch(`/api/admin/${model}/${id}`, { method: "DELETE" });
    if (!res.ok) {
      flash("err", "Xóa thất bại.");
      return;
    }
    load();
  }

  async function uploadImage(file: File, key: string) {
    setUploading(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd, credentials: "include" });
      const data = await res.json();
      if (!res.ok) {
        flash("err", (data as { error?: string }).error || "Upload ảnh thất bại.");
        return;
      }
      setForm((f) => ({ ...f, [key]: data.url }));
      flash("ok", "Đã tải ảnh lên. Bấm «Lưu» để áp dụng lên website.");
    } catch {
      flash("err", "Không kết nối được máy chủ upload.");
    } finally {
      setUploading(false);
    }
  }

  const showForm = creating || editing;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-black text-khoatom-blue">{title}</h1>
        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-khoatom-green px-4 py-2 text-sm font-bold text-white"
        >
          <Plus className="h-4 w-4" /> Thêm mới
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

      {showForm && (
        <div className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                <label className="mb-1 block text-sm font-medium">{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    value={String(form[field.key] ?? "")}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                    rows={4}
                  />
                ) : field.type === "boolean" ? (
                  <input
                    type="checkbox"
                    checked={Boolean(form[field.key])}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.checked })}
                  />
                ) : field.type === "image" ? (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void uploadImage(f, field.key);
                        e.target.value = "";
                      }}
                    />
                    {uploading ? <p className="mt-1 text-xs text-gray-500">Đang tải ảnh…</p> : null}
                    {form[field.key] ? (
                      <div className="mt-2">
                        <p className="mb-1 text-xs text-gray-500 break-all">{String(form[field.key])}</p>
                        <div className="relative h-24 w-40 overflow-hidden rounded border bg-gray-50">
                          <Image
                            src={String(form[field.key])}
                            alt="Preview"
                            fill
                            className="object-contain"
                            unoptimized
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="mt-1 text-xs text-amber-700">Chưa có ảnh — chọn file để upload, sau đó bấm Lưu.</p>
                    )}
                  </div>
                ) : (
                  <input
                    type={field.type === "number" ? "number" : "text"}
                    value={String(form[field.key] ?? "")}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border px-3 py-2 text-sm"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => void save()}
              disabled={uploading}
              className="inline-flex items-center gap-1 rounded-lg bg-khoatom-green px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
            >
              <Save className="h-4 w-4" /> Lưu
            </button>
            <button
              onClick={() => {
                setCreating(false);
                setEditing(null);
                setMessage(null);
              }}
              className="rounded-lg border px-4 py-2 text-sm"
            >
              <X className="h-4 w-4 inline" /> Hủy
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {fields.slice(0, 4).map((f) => (
                  <th key={f.key} className="px-4 py-3 text-left font-semibold">
                    {f.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && !loading ? (
                <tr>
                  <td colSpan={fields.slice(0, 4).length + 1} className="px-4 py-8 text-center text-gray-500">
                    Chưa có mục nào. Bấm «Thêm mới» để tạo.
                  </td>
                </tr>
              ) : null}
              {items.map((item) => (
                <tr key={String(item.id)} className="border-t">
                  {fields.slice(0, 4).map((f) => (
                    <td key={f.key} className="max-w-[200px] truncate px-4 py-3">
                      {f.type === "image" && item[f.key] ? (
                        <span className="text-green-700">✓ có ảnh</span>
                      ) : f.type === "boolean" ? (
                        item[f.key] ? "✓" : "—"
                      ) : (
                        String(item[f.key] ?? "")
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => startEdit(item)}
                      className="rounded p-1 text-khoatom-blue hover:bg-blue-50"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => void remove(String(item.id))}
                      className="ml-1 rounded p-1 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
