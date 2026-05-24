"use client";

import { upload } from "@vercel/blob/client";

export const MAX_UPLOAD_MB = 50;

export function validateUploadFile(file: File): string | null {
  if (file.size === 0) return "File rỗng.";
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
    return `Ảnh quá lớn (tối đa ${MAX_UPLOAD_MB}MB).`;
  }
  const isImage =
    file.type.startsWith("image/") || /\.(jpe?g|png|webp|gif|heic|heif|bmp)$/i.test(file.name);
  if (!isImage) return "Chỉ chấp nhận file ảnh.";
  return null;
}

/** Nén nhẹ ảnh cực lớn trước khi fallback upload qua server (dev/local). */
async function compressForServerUpload(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.size <= 4 * 1024 * 1024) return file;

  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 2560;
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

async function uploadViaServer(file: File): Promise<string> {
  const prepared = await compressForServerUpload(file);
  const fd = new FormData();
  fd.append("file", prepared);
  const res = await fetch("/api/upload", { method: "POST", body: fd, credentials: "include" });
  const text = await res.text();
  let data: { url?: string; error?: string } = {};
  try {
    data = JSON.parse(text) as { url?: string; error?: string };
  } catch {
    throw new Error(res.status === 413 ? "Ảnh quá lớn cho upload server. Dùng production (Vercel Blob)." : `Lỗi upload (${res.status})`);
  }
  if (!res.ok) throw new Error(data.error || "Upload thất bại.");
  if (!data.url) throw new Error("Không nhận được URL ảnh.");
  return data.url;
}

/**
 * Upload ảnh admin — client → Vercel Blob trực tiếp (tới 50MB).
 * Fallback server multipart khi chạy local không có Blob.
 */
export async function uploadAdminImage(file: File): Promise<string> {
  const safeName = file.name.replace(/[^\w.\-() ]+/g, "_").slice(0, 80) || "photo.jpg";
  const pathname = `uploads/${Date.now()}-${safeName}`;

  try {
    const blob = await upload(pathname, file, {
      access: "public",
      handleUploadUrl: "/api/upload",
    });
    return blob.url;
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("Unauthorized") || msg.includes("đăng nhập")) {
      throw new Error("Phiên đăng nhập hết hạn. Đăng xuất rồi đăng nhập lại.");
    }
    // Local dev hoặc Blob chưa cấu hình
    return uploadViaServer(file);
  }
}
