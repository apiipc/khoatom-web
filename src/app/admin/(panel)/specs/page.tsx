import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminSpecsPage() {
  const initialItems = await loadAdminItems("specs");
  return (
    <CrudTable
      model="specs"
      title="Mục thông số lắp đặt (1–7)"
      defaults={{ sortOrder: 0, items: "[]" }}
      initialItems={initialItems}
      fields={[
        { key: "num", label: "Số thứ tự", type: "number" },
        { key: "title", label: "Tiêu đề" },
        { key: "imageUrl", label: "Ảnh minh họa", type: "image" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
