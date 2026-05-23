import { mkdir, writeFile } from "fs/promises";
import os from "os";
import path from "path";
import { put } from "@vercel/blob";

export async function saveUploadedFile(file: File): Promise<string> {
  const ext = path.extname(file.name) || ".jpg";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`uploads/${filename}`, buffer, {
      access: "public",
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
    return blob.url;
  }

  if (process.env.VERCEL) {
    const tmpDir = path.join(os.tmpdir(), "khoatom-uploads");
    await mkdir(tmpDir, { recursive: true });
    await writeFile(path.join(tmpDir, filename), buffer);
    return `/api/files/${filename}`;
  }

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), buffer);
  return `/uploads/${filename}`;
}
