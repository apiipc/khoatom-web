import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();
  const { fullName, phone, email, company, address, capacity, message } = body;

  if (!fullName || !phone) {
    return NextResponse.json({ error: "Họ tên và SĐT bắt buộc" }, { status: 400 });
  }

  const quote = await prisma.quoteRequest.create({
    data: {
      fullName,
      phone,
      email: email || null,
      company: company || null,
      address: address || null,
      capacity: capacity || null,
      message: message || null,
    },
  });

  return NextResponse.json({ ok: true, id: quote.id });
}
