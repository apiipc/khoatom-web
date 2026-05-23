import { CrudTable } from "@/components/admin/CrudTable";

export default function AdminPricingPage() {
  return (
    <CrudTable
      model="pricing"
      title="Gói báo giá"
      defaults={{ active: true, popular: false, sortOrder: 0 }}
      fields={[
        { key: "name", label: "Tên gói" },
        { key: "kwp", label: "Công suất" },
        { key: "price", label: "Giá hiển thị" },
        { key: "savings", label: "Tiết kiệm/tháng" },
        { key: "features", label: "Tính năng (mỗi dòng 1 mục)", type: "textarea" },
        { key: "imageUrl", label: "Ảnh gói", type: "image" },
        { key: "popular", label: "Phổ biến nhất", type: "boolean" },
        { key: "sortOrder", label: "Thứ tự", type: "number" },
        { key: "active", label: "Hiển thị", type: "boolean" },
      ]}
    />
  );
}
