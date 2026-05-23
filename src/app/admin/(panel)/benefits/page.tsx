import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminBenefitsPage() {
  return (
    <CrudTable
      model="benefits"
      title="Lợi ích trang chủ"
      defaults={{ sortOrder: 0 }}
      fields={[
        { key: "value", label: "Giá trị (VD: 20% - 30%)" },
        { key: "label", label: "Nhãn" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
