import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminSpecsPage() {
  return (
    <CrudTable
      model="specs"
      title="Mục thông số lắp đặt (1–7)"
      defaults={{ sortOrder: 0 }}
      fields={[
        { key: "num", label: "Số thứ tự", type: "number" },
        { key: "title", label: "Tiêu đề" },
        { key: "imageUrl", label: "Ảnh minh họa (mục 1,3,4,5,6,7…)", type: "image" },
        { key: "items", label: 'Nội dung (JSON mảng, VD: ["Mục 1","Mục 2"])', type: "textarea" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
      ]}
    />
  );
}
