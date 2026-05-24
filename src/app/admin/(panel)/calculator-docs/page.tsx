import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminCalculatorDocsPage() {
  const initialItems = await loadAdminItems("calculator-docs");
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-black text-khoatom-navy">Giải thích dữ liệu</h1>
        <p className="mt-1 text-sm text-gray-600">
          Tài liệu tham chiếu từ sheet &quot;Giải thích dữ liệu&quot; trong Excel — chỉ đọc/tham khảo, có thể
          chỉnh khi cập nhật quy trình tính.
        </p>
      </div>
      <CrudTable
        model="calculator-docs"
        title="Giải thích công thức"
        defaults={{ sortOrder: 0 }}
        initialItems={initialItems}
        fields={[
          { key: "section", label: "Phần" },
          { key: "sortOrder", label: "Thứ tự", type: "number" },
          { key: "parameter", label: "Tham số / kết quả" },
          { key: "cellRef", label: "Ô Excel" },
          { key: "dataSource", label: "Nguồn dữ liệu", type: "textarea" },
          { key: "usage", label: "Cách dùng", type: "textarea" },
          { key: "controlNote", label: "Ghi chú kiểm soát", type: "textarea" },
          { key: "relatedResult", label: "Kết quả liên quan", type: "textarea" },
        ]}
      />
    </div>
  );
}
