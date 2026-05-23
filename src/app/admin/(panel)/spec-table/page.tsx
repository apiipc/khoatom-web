import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminSpecTablePage() {
  return (
    <CrudTable
      model="spec-table"
      title="Bảng thông số kỹ thuật"
      defaults={{ sortOrder: 0 }}
      fields={[
        { key: "category", label: "Hạng mục" },
        { key: "spec", label: "Thông số đề xuất" },
        { key: "note", label: "Ghi chú" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
