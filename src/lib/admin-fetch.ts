/** Gọi API admin — trả lỗi rõ ràng thay vì «Không kết nối được máy chủ». */
export async function adminFetch(
  url: string,
  init?: RequestInit,
): Promise<{ ok: boolean; data: Record<string, unknown>; status: number }> {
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
        data: {
          error:
            res.status === 413
              ? "Dữ liệu quá lớn. Thử lại hoặc nén ảnh."
              : `Lỗi máy chủ (${res.status}). Thử lại sau.`,
        },
        status: res.status,
      };
    }
  }

  if (res.status === 401) {
    data.error = "Phiên đăng nhập hết hạn. Đăng xuất rồi đăng nhập lại.";
  }

  return { ok: res.ok, data, status: res.status };
}
