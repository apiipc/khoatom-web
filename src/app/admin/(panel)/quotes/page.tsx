"use client";

import { useEffect, useState } from "react";

export default function AdminQuotesPage() {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    fetch("/api/admin/quotes").then((r) => r.json()).then(setItems);
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-black text-khoatom-blue">Yêu cầu liên hệ & báo giá</h1>
      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Họ tên</th>
              <th className="px-4 py-3 text-left">SĐT</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Công ty</th>
              <th className="px-4 py-3 text-left">Công suất</th>
              <th className="px-4 py-3 text-left">Thời gian</th>
            </tr>
          </thead>
          <tbody>
            {items.map((q) => (
              <tr key={String(q.id)} className="border-t">
                <td className="px-4 py-3 font-medium">{String(q.fullName)}</td>
                <td className="px-4 py-3">{String(q.phone)}</td>
                <td className="px-4 py-3">{String(q.email || "—")}</td>
                <td className="px-4 py-3">{String(q.company || "—")}</td>
                <td className="px-4 py-3">{String(q.capacity || "—")}</td>
                <td className="px-4 py-3 text-gray-500">
                  {q.createdAt ? new Date(String(q.createdAt)).toLocaleString("vi-VN") : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
