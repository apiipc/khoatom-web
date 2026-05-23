/** Chuẩn hóa link menu (sửa dữ liệu cũ /#dich-vu trong DB). */
export function resolveNavHref(label: string, href: string): string {
  if (label === "Dịch vụ") return "/dich-vu";
  if (href === "/#dich-vu" || href.includes("#dich-vu")) return "/dich-vu";
  return href;
}
