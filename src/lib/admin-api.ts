import { NextResponse } from "next/server";
import { requireAdmin } from "./auth";

export async function requireAdminApi() {
  const admin = await requireAdmin();
  if (!admin) {
    return { admin: null, error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { admin, error: null };
}
