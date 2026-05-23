import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminStepsPage() {
  const initialItems = await loadAdminItems("steps");
  return (
    <CrudTable
      model="steps"
      title="Quy trình bảo trì"
      defaults={{ sortOrder: 0 }}
      initialItems={initialItems}
      fields={[
        { key: "stepNumber", label: "Bước số", type: "number" },
        { key: "title", label: "Tiêu đề" },
        { key: "description", label: "Mô tả", type: "textarea" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
