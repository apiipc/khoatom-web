import { redirect } from "next/navigation";

/** Trang cũ — chuyển sang menu sheet HGĐ/HKD */
export default function AdminCalculatorParamsRedirect() {
  redirect("/admin/hgd-params");
}
