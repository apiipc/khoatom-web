import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminComparisonPage() {
  const initialItems = await loadAdminItems("comparison");
  return (
    <CrudTable
      model="comparison"
      title="Bảng so sánh gói"
      defaults={{ sortOrder: 0 }}
      initialItems={initialItems}
      fields={[
        { key: "category", label: "Hạng mục" },
        { key: "col1", label: "Gói cơ bản" },
        { key: "col2", label: "Gói tiêu chuẩn" },
        { key: "col3", label: "Gói nâng cao" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
