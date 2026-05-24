import { prisma } from "./prisma";

const LOADERS: Record<string, () => Promise<Record<string, unknown>[]>> = {
  services: async () => prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
  projects: async () => prisma.project.findMany({ orderBy: { sortOrder: "asc" } }),
  steps: async () => prisma.processStep.findMany({ orderBy: { sortOrder: "asc" } }),
  nav: async () => prisma.navItem.findMany({ orderBy: { sortOrder: "asc" } }),
  pricing: async () => prisma.pricingPackage.findMany({ orderBy: { sortOrder: "asc" } }),
  comparison: async () => prisma.comparisonRow.findMany({ orderBy: { sortOrder: "asc" } }),
  benefits: async () => prisma.benefit.findMany({ orderBy: { sortOrder: "asc" } }),
  specs: async () => prisma.specSection.findMany({ orderBy: { sortOrder: "asc" } }),
  "spec-table": async () => prisma.specTableRow.findMany({ orderBy: { sortOrder: "asc" } }),
  quotes: async () => prisma.quoteRequest.findMany({ orderBy: { createdAt: "desc" } }),
  "calculator-params": async () => prisma.calculatorParam.findMany({ orderBy: { sortOrder: "asc" } }),
  "evn-rates": async () => prisma.evnElectricityRate.findMany({ orderBy: { sortOrder: "asc" } }),
  "hgd-params": async () =>
    prisma.calculatorParam.findMany({
      where: { OR: [{ category: "hgd" }, { category: "shared" }] },
      orderBy: { sortOrder: "asc" },
    }),
  "hkd-params": async () =>
    prisma.calculatorParam.findMany({
      where: { OR: [{ category: "hkd" }, { category: "shared" }] },
      orderBy: { sortOrder: "asc" },
    }),
  "hgd-battery": async () =>
    prisma.calculatorBatteryRow.findMany({ where: { sheet: "HGĐ" }, orderBy: { sortOrder: "asc" } }),
  "hkd-battery": async () =>
    prisma.calculatorBatteryRow.findMany({ where: { sheet: "HKD" }, orderBy: { sortOrder: "asc" } }),
  "customer-fields": async () => prisma.customerInputField.findMany({ orderBy: { sortOrder: "asc" } }),
  "calculator-docs": async () =>
    prisma.calculatorDocRow.findMany({ orderBy: [{ section: "asc" }, { sortOrder: "asc" }] }),
};

export async function loadAdminItems(model: string) {
  const loader = LOADERS[model];
  if (!loader) return [];
  return loader();
}
