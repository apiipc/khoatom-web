"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Chuyển /#dich-vu (bookmark cũ) sang trang Dịch vụ mới. */
export function HomeHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (hash === "#dich-vu" || hash === "#dich-vu/") {
      router.replace("/dich-vu");
    }
  }, [router]);

  return null;
}
