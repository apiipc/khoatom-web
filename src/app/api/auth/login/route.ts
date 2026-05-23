import { NextResponse } from "next/server";
import { createSession, verifyLogin } from "@/lib/auth";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  if (!email || !password) {
    return NextResponse.json({ error: "Email và mật khẩu bắt buộc" }, { status: 400 });
  }

  const admin = await verifyLogin(email, password);
  if (!admin) {
    return NextResponse.json({ error: "Sai email hoặc mật khẩu" }, { status: 401 });
  }

  await createSession(admin.id, admin.email);
  return NextResponse.json({ ok: true, name: admin.name });
}
