import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpecsInstallationPage } from "@/components/specs/SpecsInstallationPage";
import { getSiteData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DichVuPage() {
  const data = await getSiteData();
  if (!data.settings) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-gray-600">Không tải được dữ liệu. Vui lòng thử lại sau.</p>
        <Link href="/" className="font-semibold text-khoatom-blue">
          Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <>
      <Header settings={data.settings} navItems={data.navItems} activeNavLabel="Dịch vụ" />
      <SpecsInstallationPage
        settings={data.settings}
        navItems={data.navItems}
        specSections={data.specSections}
        specTableRows={data.specTableRows}
      />
      <Footer settings={data.settings} navItems={data.navItems} />
    </>
  );
}
