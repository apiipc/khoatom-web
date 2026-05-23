import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminComparisonPage() {
  return (
    <CrudTable
      model="comparison"
      title="Bảng so sánh gói"
      defaults={{ sortOrder: 0 }}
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
