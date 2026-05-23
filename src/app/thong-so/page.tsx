import { redirect } from "next/navigation";

/** URL cũ — chuyển về /dich-vu (một trang duy nhất). */
export default function ThongSoRedirectPage() {
  redirect("/dich-vu");
}
