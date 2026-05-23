import { prisma } from "./prisma";

export { parseLines, parseHighlights } from "./parse";

export async function getSiteData() {
  const [
    settings,
    navItems,
    services,
    benefits,
    projects,
    processSteps,
    pricingPackages,
    comparisonRows,
    specSections,
    specTableRows,
  ] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: "main" } }),
    prisma.navItem.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    prisma.service.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    prisma.benefit.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.project.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    prisma.processStep.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.pricingPackage.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    prisma.comparisonRow.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.specSection.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.specTableRow.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return {
    settings,
    navItems,
    services,
    benefits,
    projects,
    processSteps,
    pricingPackages,
    comparisonRows,
    specSections,
    specTableRows,
  };
}
