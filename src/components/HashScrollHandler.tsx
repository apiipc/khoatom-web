"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function scrollToHash() {
  const id = window.location.hash.replace(/^#/, "");
  if (!id) return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/** Cuộn tới #bao-tri, #lien-he… sau khi chuyển trang (App Router không tự scroll). */
export function HashScrollHandler() {
  const pathname = usePathname();

  useEffect(() => {
    const run = () => requestAnimationFrame(scrollToHash);
    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, [pathname]);

  return null;
}

export function scrollToSectionId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.history.pushState(null, "", `/#${id}`);
  window.dispatchEvent(new Event("hashchange"));
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
