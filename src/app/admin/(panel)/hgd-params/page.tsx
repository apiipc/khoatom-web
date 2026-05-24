import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminHgdParamsPage() {
  const [params, battery] = await Promise.all([
    loadAdminItems("hgd-params"),
    loadAdminItems("hgd-battery"),
  ]);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-black text-khoatom-navy">Sheet HGĐ — Sinh hoạt</h1>
        <p className="mt-1 text-sm text-gray-600">
          Tham số công thức và các mức pin lưu trữ (cột E, hàng 8–13). Tham số dùng chung với HKD có nhãn
          &quot;HGĐ/HKD&quot;.
        </p>
      </div>

      <CrudTable
        model="calculator-params"
        title="Tham số công thức (HGĐ + dùng chung)"
        defaults={{ unit: "", category: "hgd", sheet: "HGĐ", sortOrder: 0 }}
        initialItems={params}
        fields={[
          { key: "key", label: "Khóa (key)" },
          { key: "label", label: "Tên hiển thị" },
          { key: "value", label: "Giá trị", type: "number" },
          { key: "unit", label: "Đơn vị" },
          { key: "category", label: "Nhóm (hgd / shared)" },
          { key: "sheet", label: "Sheet Excel" },
          { key: "sortOrder", label: "Thứ tự", type: "number" },
        ]}
      />

      <CrudTable
        model="hgd-battery"
        title="Bộ lưu điện (cột E)"
        defaults={{ sheet: "HGĐ", sortOrder: 0 }}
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
