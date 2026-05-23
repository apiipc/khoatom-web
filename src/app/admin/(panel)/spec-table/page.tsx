import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminSpecTablePage() {
  const initialItems = await loadAdminItems("spec-table");
  return (
    <CrudTable
      model="spec-table"
      title="Bảng thông số kỹ thuật"
      defaults={{ sortOrder: 0 }}
      initialItems={initialItems}
      fields={[
        { key: "category", label: "Hạng mục" },
        { key: "spec", label: "Thông số đề xuất" },
        { key: "note", label: "Ghi chú" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
