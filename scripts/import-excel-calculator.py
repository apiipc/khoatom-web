#!/usr/bin/env python3
"""Đọc file Excel giá điện và ghi prisma/excel-seed.json (chạy lại rồi npm run db:seed)."""
import json
import re
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
XLSX = ROOT / "gia dien" / "giá điện.xlsx"
OUT = ROOT / "prisma" / "excel-seed.json"

SEGMENT_MAP = {
    "sản xuất": "production",
    "kinh doanh": "business",
    "sinh hoạt": "residential",
}
SLOT_MAP = {
    "bình thường": "normal",
    "thấp điểm": "low",
    "cao điểm": "peak",
}


def norm(s):
    return (s or "").strip().lower()


def category_for(label, segment, price):
    l = norm(label)
    if segment == "residential" and price and "bậc" in l:
        return "residential_tier"
    if "bình thường" in l:
        return f"{segment}_normal" if segment != "other" else "business_normal"
    if "thấp điểm" in l:
        return f"{segment}_low" if segment != "other" else "business_low"
    if "cao điểm" in l:
        return f"{segment}_peak" if segment != "other" else "business_peak"
    return "other"


def parse_evn(ws):
    rows = []
    segment = "other"
    voltage = None
    for r in range(7, 54):
        label = ws.cell(r, 2).value
        price = ws.cell(r, 3).value
        ref_bill = ws.cell(r, 4).value
        ref_ratio = ws.cell(r, 5).value
        if not label and price is None and ref_bill is None:
            continue
        label = str(label).strip() if label else ""
        low = norm(label)
        for key, seg in SEGMENT_MAP.items():
            if key in low:
                segment = seg
                voltage = None
        if "cấp điện áp" in low:
            voltage = label
        time_slot = None
        for key, slot in SLOT_MAP.items():
            if key in low:
                time_slot = slot
        tier = None
        m = re.search(r"(\d+)\s*[-–]\s*(\d+)", label)
        if m and segment == "residential":
            tier = int(m.group(2)) - int(m.group(1)) + 1
        if "401" in label or "trở lên" in label:
            tier = None
        rows.append(
            {
                "excelRow": r,
                "segment": segment,
                "voltageLevel": voltage,
                "label": label or f"Hàng {r}",
                "timeSlot": time_slot,
                "category": category_for(label, segment, price),
                "tierMaxKwh": tier,
                "pricePerKwh": float(price) if isinstance(price, (int, float)) else None,
                "referenceBill": float(ref_bill) if isinstance(ref_bill, (int, float)) else None,
                "referenceDaytimeRatio": float(ref_ratio) if isinstance(ref_ratio, (int, float)) else None,
                "description": None,
                "sortOrder": len(rows) + 1,
            }
        )
    return rows


def main():
    wb = openpyxl.load_workbook(XLSX, data_only=True)
    evn = parse_evn(wb["EVN"])
    existing = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    data = {
        "evn": evn,
        "calculatorParams": existing.get("calculatorParams", []),
        "batteryRows": existing.get("batteryRows", []),
        "fields": existing.get("fields", []),
        "docs": existing.get("docs", []),
    }
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {len(evn)} EVN rows to {OUT}")


if __name__ == "__main__":
    main()
