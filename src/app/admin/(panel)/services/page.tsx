import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminServicesPage() {
  return (
    <CrudTable
      model="services"
      title="Dịch vụ"
      defaults={{ active: true, icon: "home", sortOrder: 0 }}
      fields={[
        { key: "title", label: "Tiêu đề" },
        { key: "description", label: "Mô tả", type: "textarea" },
        { key: "icon", label: "Icon (home/wrench/monitor/farm)" },
        { key: "imageUrl", label: "Ảnh", type: "image" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
        { key: "active", label: "Hiển thị", type: "boolean" },
      ]}
    />
  );
}
