import { SettingsForm } from "@/components/admin/SettingsForm";
import { prisma } from "@/lib/prisma";

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "main" } });
  if (!settings) {
    return <p className="text-gray-600">Chưa có cài đặt. Chạy seed database.</p>;
  }
  return <SettingsForm initial={settings as unknown as Record<string, unknown>} />;
}
