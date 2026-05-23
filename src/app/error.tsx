"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-8 text-center">
      <h1 className="text-2xl font-black text-khoatom-blue">Đã xảy ra lỗi</h1>
      <p className="max-w-md text-sm text-gray-600">
        Không tải được trang. Thường do kết nối cơ sở dữ liệu tạm thời — thử lại sau vài giây.
      </p>
      {error.digest && <p className="text-xs text-gray-400">Mã lỗi: {error.digest}</p>}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-khoatom-green px-5 py-2 text-sm font-bold text-white"
        >
          Thử lại
        </button>
        <Link href="/" className="rounded-lg border border-khoatom-blue px-5 py-2 text-sm font-bold text-khoatom-blue">
          Về trang chủ
        </Link>
        <Link href="/dich-vu" className="rounded-lg border px-5 py-2 text-sm font-semibold text-gray-700">
          Dịch vụ
        </Link>
        <Link href="/bao-gia" className="rounded-lg border px-5 py-2 text-sm font-semibold text-gray-700">
          Báo giá
        </Link>
      </div>
    </div>
  );
}
