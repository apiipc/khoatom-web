import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminNavPage() {
  return (
    <CrudTable
      model="nav"
      title="Menu website"
      defaults={{ active: true, sortOrder: 0 }}
      fields={[
        { key: "label", label: "Nhãn" },
        { key: "href", label: "Đường dẫn" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
        { key: "active", label: "Hiển thị", type: "boolean" },
      ]}
    />
  );
}
