"use client";

import { useEffect, useState } from "react";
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
}: {
  model: string;
  title: string;
  fields: Field[];
  defaults?: Record<string, unknown>;
}) {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>(defaults);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/admin/${model}`);
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [model]);

  function startCreate() {
    setCreating(true);
    setEditing(null);
    setForm({ ...defaults });
  }

  function startEdit(item: Record<string, unknown>) {
    setEditing(item);
    setCreating(false);
    setForm({ ...item });
  }

  async function save() {
    const url = editing ? `/api/admin/${model}/${editing.id}` : `/api/admin/${model}`;
    const method = editing ? "PUT" : "POST";
    const data = { ...form };
    fields.forEach((f) => {
      if (f.type === "number" && data[f.key] !== undefined) data[f.key] = Number(data[f.key]);
      if (f.type === "boolean") data[f.key] = Boolean(data[f.key]);
    });
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    setCreating(false);
    setEditing(null);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Xóa mục này?")) return;
    await fetch(`/api/admin/${model}/${id}`, { method: "DELETE" });
    load();
  }

  async function uploadImage(file: File, key: string) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const { url } = await res.json();
    setForm((f) => ({ ...f, [key]: url }));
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
                    <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], field.key)} />
                    {form[field.key] ? <p className="mt-1 text-xs text-gray-500">{String(form[field.key])}</p> : null}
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
            <button onClick={save} className="inline-flex items-center gap-1 rounded-lg bg-khoatom-green px-4 py-2 text-sm font-bold text-white">
              <Save className="h-4 w-4" /> Lưu
            </button>
            <button onClick={() => { setCreating(false); setEditing(null); }} className="rounded-lg border px-4 py-2 text-sm">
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
                  <th key={f.key} className="px-4 py-3 text-left font-semibold">{f.label}</th>
                ))}
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={String(item.id)} className="border-t">
                  {fields.slice(0, 4).map((f) => (
                    <td key={f.key} className="max-w-[200px] truncate px-4 py-3">
                      {f.type === "boolean" ? (item[f.key] ? "✓" : "—") : String(item[f.key] ?? "")}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => startEdit(item)} className="rounded p-1 text-khoatom-blue hover:bg-blue-50">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => remove(String(item.id))} className="ml-1 rounded p-1 text-red-600 hover:bg-red-50">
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
