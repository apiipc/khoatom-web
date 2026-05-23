import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminBenefitsPage() {
  const initialItems = await loadAdminItems("benefits");
  return (
    <CrudTable
      model="benefits"
      title="Lợi ích trang chủ"
      defaults={{ sortOrder: 0 }}
      initialItems={initialItems}
      fields={[
        { key: "value", label: "Giá trị (VD: 20% - 30%)" },
        { key: "label", label: "Nhãn" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
