const MAX_UPLOAD_MB = 4;

export function validateUploadFile(file: File): string | null {
  if (file.size === 0) return "File rỗng.";
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
    return `Ảnh quá lớn (tối đa ${MAX_UPLOAD_MB}MB). Hãy nén ảnh rồi thử lại.`;
  }
  if (!file.type.startsWith("image/")) return "Chỉ chấp nhận file ảnh.";
  return null;
}

/** Gọi API admin — trả lỗi rõ ràng thay vì «Không kết nối được máy chủ». */
export async function adminFetch(url: string, init?: RequestInit): Promise<{ ok: boolean; data: Record<string, unknown>; status: number }> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, credentials: "include" });
  } catch {
    return { ok: false, data: { error: "Mất kết nối mạng. Kiểm tra internet rồi thử lại." }, status: 0 };
  }

  const text = await res.text();
  let data: Record<string, unknown> = {};
  if (text) {
    try {
      data = JSON.parse(text) as Record<string, unknown>;
    } catch {
      return {
        ok: false,
        data: { error: res.status === 413 ? "File quá lớn. Hãy nén ảnh dưới 4MB." : `Lỗi máy chủ (${res.status}). Thử lại sau.` },
        status: res.status,
      };
    }
  }

  if (res.status === 401) {
    data.error = "Phiên đăng nhập hết hạn. Đăng xuất rồi đăng nhập lại.";
  }

  return { ok: res.ok, data, status: res.status };
}
