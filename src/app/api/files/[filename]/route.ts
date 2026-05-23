import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import os from "os";

type RouteContext = { params: Promise<{ filename: string }> };

export async function GET(_req: Request, context: RouteContext) {
  const { filename } = await context.params;
  if (!filename || filename.includes("..") || filename.includes("/")) {
    return NextResponse.json({ error: "Invalid file" }, { status: 400 });
  }

  const filePath = path.join(os.tmpdir(), "khoatom-uploads", filename);
  try {
    const data = await readFile(filePath);
    const ext = path.extname(filename).toLowerCase();
    const type =
      ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : ext === ".gif"
            ? "image/gif"
            : "image/jpeg";
    return new NextResponse(data, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
