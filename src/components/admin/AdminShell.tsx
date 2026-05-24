"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  DollarSign,
  Wrench,
  FolderOpen,
  ListOrdered,
  Shield,
  Table,
  Menu,
  LogOut,
  Phone,
  Award,
  Calculator,
  Zap,
  FileSpreadsheet,
} from "lucide-react";
import { useState } from "react";

const NAV = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/admin/settings", label: "Cài đặt & ảnh", icon: Settings },
  { href: "/admin/pricing", label: "Báo giá", icon: DollarSign },
  { href: "/admin/evn-rates", label: "Excel: EVN", icon: Zap },
  { href: "/admin/hgd-params", label: "Excel: HGĐ", icon: FileSpreadsheet },
  { href: "/admin/hkd-params", label: "Excel: HKD", icon: FileSpreadsheet },
  { href: "/admin/customer-fields", label: "Excel: Khách hàng", icon: Calculator },
  { href: "/admin/calculator-docs", label: "Excel: Giải thích", icon: ListOrdered },
  { href: "/admin/comparison", label: "Bảng so sánh", icon: Table },
  { href: "/admin/specs", label: "Thông số lắp đặt", icon: ListOrdered },
  { href: "/admin/spec-table", label: "Bảng kỹ thuật", icon: Shield },
  { href: "/admin/services", label: "Dịch vụ", icon: Wrench },
  { href: "/admin/benefits", label: "Lợi ích", icon: Award },
  { href: "/admin/projects", label: "Dự án", icon: FolderOpen },
  { href: "/admin/steps", label: "Quy trình", icon: ListOrdered },
  { href: "/admin/nav", label: "Menu", icon: Menu },
  { href: "/admin/quotes", label: "Yêu cầu liên hệ", icon: Phone },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-khoatom-navy text-white transition lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-white/10 p-4">
          <p className="text-lg font-black text-khoatom-red">KHOATOM</p>
          <p className="text-xs text-blue-200">Quản trị nội dung</p>
        </div>
        <nav className="max-h-[calc(100vh-120px)] space-y-1 overflow-y-auto p-3">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                  active ? "bg-khoatom-blue font-bold" : "hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={logout}
          className="m-3 flex w-[calc(100%-24px)] items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" /> Đăng xuất
        </button>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b bg-white px-4 py-3 lg:hidden">
          <button onClick={() => setOpen(!open)} className="rounded p-2 hover:bg-gray-100">
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" target="_blank" className="text-sm font-semibold text-khoatom-blue">
            Xem website
          </Link>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
