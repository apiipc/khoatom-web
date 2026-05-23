import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminNavPage() {
  const initialItems = await loadAdminItems("nav");
  return (
    <CrudTable
      model="nav"
      title="Menu website"
      defaults={{ active: true, sortOrder: 0 }}
      initialItems={initialItems}
      fields={[
        { key: "label", label: "Nhãn" },
        { key: "href", label: "Đường dẫn" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
        { key: "active", label: "Hiển thị", type: "boolean" },
      ]}
    />
  );
}
