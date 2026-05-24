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

type RouteContext = { params: Promise<{ model: string }> };

export async function GET(_req: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { model } = await context.params;
  const key = MODEL_MAP[model];
  if (!key) return NextResponse.json({ error: "Model không hợp lệ" }, { status: 400 });

  // @ts-expect-error dynamic prisma
  const items = await prisma[key].findMany({
    orderBy:
      model === "quotes"
        ? { createdAt: "desc" }
        : model === "calculator-docs"
          ? [{ section: "asc" }, { sortOrder: "asc" }]
          : { sortOrder: "asc" },
  });
  return NextResponse.json(items);
}

export async function POST(request: Request, context: RouteContext) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { model } = await context.params;
  const key = MODEL_MAP[model];
  if (!key || model === "quotes") {
    return NextResponse.json({ error: "Model không hỗ trợ tạo" }, { status: 400 });
  }

  const body = sanitizeAdminBody(await request.json());
  // @ts-expect-error dynamic prisma
  const item = await prisma[key].create({ data: body });
  after(() => revalidateSiteData());
  return NextResponse.json(item);
}
