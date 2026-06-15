export const SITE_URL = "https://www.khoatom.io.vn";

export const SITE_NAME = "KHOATOM";

export const DEFAULT_KEYWORDS = [
  "thi công điện mặt trời",
  "bảo trì điện mặt trời",
  "vệ sinh tấm pin năng lượng mặt trời",
  "sửa inverter điện mặt trời",
  "lắp đặt điện mặt trời áp mái",
  "bảo dưỡng hệ thống solar",
  "điện mặt trời Khánh Hòa",
  "KHOATOM",
];

export function canonical(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}
