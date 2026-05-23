"use client";

import Link from "next/link";

export default function RootGlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="vi">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-8 text-center font-sans">
        <h1 className="text-2xl font-bold text-blue-900">Lỗi hệ thống</h1>
        <p className="text-sm text-gray-600">Vui lòng thử lại hoặc quay về trang chủ.</p>
        {error.digest && <p className="text-xs text-gray-400">{error.digest}</p>}
        <div className="flex gap-3">
          <button type="button" onClick={() => reset()} className="rounded-lg bg-green-600 px-4 py-2 text-white">
            Thử lại
          </button>
          <Link href="/" className="rounded-lg border px-4 py-2 text-blue-900">
            Trang chủ
          </Link>
        </div>
      </body>
    </html>
  );
}
