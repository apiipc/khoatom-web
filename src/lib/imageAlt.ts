/** Build descriptive alt text for CMS images without changing stored data. */
export function serviceImageAlt(title: string, brand = "KHOATOM") {
  return `${title} - dịch vụ điện mặt trời ${brand} Khánh Hòa`;
}

export function projectImageAlt(title: string, location?: string | null, brand = "KHOATOM") {
  const place = location?.trim();
  if (place) {
    return `Dự án ${title} tại ${place} - thi công điện mặt trời ${brand}`;
  }
  return `Dự án ${title} - thi công điện mặt trời ${brand} Khánh Hòa`;
}
