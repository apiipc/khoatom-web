import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminProjectsPage() {
  return (
    <CrudTable
      model="projects"
      title="Dự án tiêu biểu"
      defaults={{ active: true, sortOrder: 0 }}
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
