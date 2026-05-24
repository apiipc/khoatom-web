import { after } from "next/server";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-api";
import { sanitizeAdminBody } from "@/lib/admin-data";
import { revalidateSiteData } from "@/lib/data";
import { prisma } from "@/lib/prisma";

const MODEL_MAP: Record<string, keyof typeof prisma> = {
  services: "service",
  projects: "project",
  steps: "processStep",
  nav: "navItem",
  pricing: "pricingPackage",
  comparison: "comparisonRow",
  benefits: "benefit",
  specs: "specSection",
  "spec-table": "specTableRow",
  quotes: "quoteRequest",
  "calculator-params": "calculatorParam",
  "evn-rates": "evnElectricityRate",
  "hgd-params": "calculatorParam",
  "hkd-params": "calculatorParam",
  "hgd-battery": "calculatorBatteryRow",
  "hkd-battery": "calculatorBatteryRow",
  "customer-fields": "customerInputField",
  "calculator-docs": "calculatorDocRow",
};

type RouteContext = { params: Promise<{ model: string; id: string }> };

export async function PUT(request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { model, id } = await context.params;
  const key = MODEL_MAP[model];
  if (!key) return NextResponse.json({ error: "Model không hợp lệ" }, { status: 400 });

  const body = sanitizeAdminBody(await request.json());
  // @ts-expect-error dynamic prisma
  const item = await prisma[key].update({ where: { id }, data: body });
  after(() => revalidateSiteData());
  return NextResponse.json(item);
}

export async function DELETE(_req: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { model, id } = await context.params;
  const key = MODEL_MAP[model];
  if (!key) return NextResponse.json({ error: "Model không hợp lệ" }, { status: 400 });

  // @ts-expect-error dynamic prisma
  await prisma[key].delete({ where: { id } });
  after(() => revalidateSiteData());
  return NextResponse.json({ ok: true });
}
