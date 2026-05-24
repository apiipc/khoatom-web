import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminCustomerFieldsPage() {
  const initialItems = await loadAdminItems("customer-fields");
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-black text-khoatom-navy">Sheet khách hàng</h1>
        <p className="mt-1 text-sm text-gray-600">
          Các ô nhập C4–C8: tiền điện, tỷ lệ ban ngày, loại giá, pha, bộ lưu điện. Giá trị mặc định hiển thị
          trên trang /bao-gia.
        </p>
      </div>
      <CrudTable
        model="customer-fields"
        title="Ô nhập khách hàng"
        defaults={{ inputType: "text", sortOrder: 0 }}
        initialItems={initialItems}
        fields={[
          { key: "key", label: "Khóa (key)" },
          { key: "label", label: "Nhãn hiển thị" },
          { key: "cellRef", label: "Ô Excel (vd. C4)" },
          { key: "inputType", label: "Loại (number / percent / select / text)" },
          { key: "options", label: "Tùy chọn (phân cách dấu phẩy)" },
          { key: "defaultValue", label: "Giá trị mặc định" },
          { key: "helpText", label: "Ghi chú" },
          { key: "sortOrder", label: "Thứ tự", type: "number" },
        ]}
      />
    </div>
  );
}
