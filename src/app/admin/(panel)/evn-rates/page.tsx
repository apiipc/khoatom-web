import { CrudTable } from "@/components/admin/CrudTable";
import { loadAdminItems } from "@/lib/admin-models";

export default async function AdminEvnRatesPage() {
  const initialItems = await loadAdminItems("evn-rates");
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-black text-khoatom-navy">Sheet EVN — Biểu giá điện</h1>
        <p className="mt-1 text-sm text-gray-600">
          Toàn bộ bảng giá từ Excel (sản xuất, kinh doanh, sinh hoạt). Ô tham chiếu hóa đơn: D41/E41 (KD), D46/E46
          (SH).
        </p>
      </div>
      <CrudTable
        model="evn-rates"
        title="Biểu giá điện EVN"
        defaults={{ segment: "other", category: "other", sortOrder: 0 }}
        initialItems={initialItems}
        fields={[
          { key: "excelRow", label: "Hàng Excel", type: "number" },
          { key: "label", label: "Tên bậc / khung giờ" },
          { key: "segment", label: "Phân khúc (production / business / residential / other)" },
          { key: "voltageLevel", label: "Cấp điện áp" },
          { key: "timeSlot", label: "Khung giờ (normal / low / peak)" },
          { key: "category", label: "Loại (residential_tier, business_normal, …)" },
          { key: "tierMaxKwh", label: "Giới hạn kWh bậc", type: "number" },
          { key: "pricePerKwh", label: "Giá (VNĐ/kWh)", type: "number" },
          { key: "referenceBill", label: "Hóa đơn tham chiếu (ô D)", type: "number" },
          { key: "referenceDaytimeRatio", label: "Tỷ lệ ban ngày tham chiếu (ô E)", type: "number" },
          { key: "description", label: "Mô tả", type: "textarea" },
          { key: "sortOrder", label: "Thứ tự", type: "number" },
        ]}
      />
    </div>
  );
}
