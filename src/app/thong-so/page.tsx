import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpecsInstallationPage } from "@/components/specs/SpecsInstallationPage";
import { getSiteData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ThongSoPage() {
  const data = await getSiteData();
  if (!data.settings) return null;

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
