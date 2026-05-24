import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminHkdParamsPage() {
  const [params, battery] = await Promise.all([
    loadAdminItems("hkd-params"),
    loadAdminItems("hkd-battery"),
  ]);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-black text-khoatom-navy">Sheet HKD — Kinh doanh</h1>
        <p className="mt-1 text-sm text-gray-600">
          Tham số công thức và các mức pin lưu trữ. Sheet HKD tham chiếu ô EVN!E41/F41 (kinh doanh).
        </p>
      </div>

      <CrudTable
        model="calculator-params"
        title="Tham số công thức (HKD + dùng chung)"
        defaults={{ unit: "", category: "hkd", sheet: "HKD", sortOrder: 0 }}
        initialItems={params}
        fields={[
          { key: "key", label: "Khóa (key)" },
          { key: "label", label: "Tên hiển thị" },
          { key: "value", label: "Giá trị", type: "number" },
          { key: "unit", label: "Đơn vị" },
          { key: "category", label: "Nhóm (hkd / shared)" },
          { key: "sheet", label: "Sheet Excel" },
          { key: "sortOrder", label: "Thứ tự", type: "number" },
        ]}
      />

      <CrudTable
        model="hkd-battery"
        title="Bộ lưu điện (cột E)"
        defaults={{ sheet: "HKD", sortOrder: 0 }}
        initialItems={battery}
        fields={[
          { key: "excelRow", label: "Hàng Excel", type: "number" },
          { key: "batteryKwh", label: "Dung lượng (kWh)", type: "number" },
          { key: "sortOrder", label: "Thứ tự", type: "number" },
        ]}
      />
    </div>
  );
}
