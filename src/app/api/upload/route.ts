import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { saveUploadedFile } from "@/lib/upload-storage";

export const runtime = "nodejs";

const MAX_BYTES = 50 * 1024 * 1024;

const IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
];

/** Client upload trực tiếp lên Vercel Blob (ảnh >4MB, không qua body serverless). */
async function handleClientUpload(request: Request) {
  const body = (await request.json()) as HandleUploadBody;

  const jsonResponse = await handleUpload({
    body,
    request,
    onBeforeGenerateToken: async () => {
      const admin = await requireAdmin();
      if (!admin) {
        throw new Error("Phiên đăng nhập không hợp lệ. Đăng xuất rồi đăng nhập lại.");
      }
      return {
        allowedContentTypes: IMAGE_TYPES,
        maximumSizeInBytes: MAX_BYTES,
        addRandomSuffix: true,
        tokenPayload: JSON.stringify({ adminId: admin.id }),
      };
    },
  });

  return NextResponse.json(jsonResponse);
}

/** Fallback local / ảnh nhỏ: upload qua server (giới hạn ~4.5MB trên Vercel). */
async function handleMultipartUpload(request: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Phiên đăng nhập không hợp lệ. Đăng xuất rồi đăng nhập lại." },
      { status: 401 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) {
    return NextResponse.json({ error: "Không có file" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Ảnh quá lớn (tối đa 50MB)." }, { status: 400 });
  }

  const url = await saveUploadedFile(file);
  return NextResponse.json({ url });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  try {
    if (contentType.includes("multipart/form-data")) {
      return await handleMultipartUpload(request);
    }
    return await handleClientUpload(request);
  } catch (err) {
    console.error("Upload failed:", err);
    const message = err instanceof Error ? err.message : "Upload thất bại";
    const status = message.includes("đăng nhập") ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
