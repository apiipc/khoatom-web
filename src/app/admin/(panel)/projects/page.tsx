import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminProjectsPage() {
  const initialItems = await loadAdminItems("projects");
  return (
    <CrudTable
      model="projects"
      title="Dự án tiêu biểu"
      defaults={{ active: true, sortOrder: 0 }}
      initialItems={initialItems}
      fields={[
        { key: "title", label: "Tên dự án" },
        { key: "location", label: "Địa điểm" },
        { key: "capacity", label: "Công suất" },
        { key: "imageUrl", label: "Ảnh dự án", type: "image" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
        { key: "active", label: "Hiển thị", type: "boolean" },
      ]}
    />
  );
}
