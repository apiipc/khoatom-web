import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminStepsPage() {
  return (
    <CrudTable
      model="steps"
      title="Quy trình bảo trì"
      defaults={{ sortOrder: 0 }}
      fields={[
        { key: "stepNumber", label: "Bước số", type: "number" },
        { key: "title", label: "Tiêu đề" },
        { key: "description", label: "Mô tả", type: "textarea" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
