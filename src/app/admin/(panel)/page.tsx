import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [projects, quotes, services, pricing] = await Promise.all([
    prisma.project.count(),
    prisma.quoteRequest.count({ where: { status: "new" } }),
    prisma.service.count(),
    prisma.pricingPackage.count(),
  ]);

  const recentQuotes = await prisma.quoteRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-black text-khoatom-blue">Tổng quan</h1>
        <Link href="/" target="_blank" className="rounded-lg border px-4 py-2 text-sm font-semibold text-khoatom-blue hover:bg-blue-50">
          Xem website
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Dự án", value: projects, href: "/admin/projects" },
          { label: "Yêu cầu mới", value: quotes, href: "/admin/quotes" },
          { label: "Dịch vụ", value: services, href: "/admin/services" },
          { label: "Gói báo giá", value: pricing, href: "/admin/pricing" },
        ].map((s) => (
          <Link key={s.label} href={s.href} className="rounded-xl bg-white p-5 shadow-sm hover:border-khoatom-blue border">
            <p className="text-3xl font-black text-khoatom-dark">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-bold">Yêu cầu liên hệ / báo giá mới nhất</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-gray-500">
              <th className="pb-2">Họ tên</th>
              <th className="pb-2">SĐT</th>
              <th className="pb-2">Gói/Công suất</th>
              <th className="pb-2">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {recentQuotes.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-gray-500">
                  Chưa có yêu cầu liên hệ — khách gửi form trên website sẽ hiện ở đây.
                </td>
              </tr>
            ) : null}
            {recentQuotes.map((q) => (
              <tr key={q.id} className="border-b">
                <td className="py-2 font-medium">{q.fullName}</td>
                <td className="py-2">{q.phone}</td>
                <td className="py-2">{q.capacity || "—"}</td>
                <td className="py-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs ${q.status === "new" ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}>
                    {q.status === "new" ? "Chờ xử lý" : q.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
