import { after } from "next/server";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-api";
import { revalidateSiteData } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;
  const settings = await prisma.siteSettings.findUnique({ where: { id: "main" } });
  return NextResponse.json(settings);
}

export async function PUT(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;
  const body = await request.json();
  const settings = await prisma.siteSettings.update({
    where: { id: "main" },
    data: body,
  });
  after(() => revalidateSiteData());
  return NextResponse.json(settings);
}
