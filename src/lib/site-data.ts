export const site = {
  brand: "KHOATOM",
  company: "CÔNG TY TNHH TMDV CÔNG NGHIỆP KHOATOM",
  tagline: "Năng lượng sạch – Tương lai xanh",
  logo: "/logo.jpg",
  heroImage: "/hero.png",
  phone1: "0909.123.456",
  phone2: "0918.765.432",
  email: "info@khoatom.com",
  website: "www.khoatom.com",
  address: "Khu công nghiệp VSIP II, Bình Dương",
  hours: "Thứ 2 – Thứ 7: 8:00 – 17:30",
};

export const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Dịch vụ", href: "/#dich-vu" },
  { label: "Dự án", href: "/#du-an" },
  { label: "Báo giá", href: "/bao-gia" },
  { label: "Bảo trì", href: "/#bao-tri" },
  { label: "Giới thiệu", href: "/#gioi-thieu" },
  { label: "Liên hệ", href: "/#lien-he" },
];

export const heroHighlights = [
  "Tiết kiệm chi phí điện",
  "Vận hành ổn định",
  "Phát triển bền vững",
];

export const heroFeatures = [
  { title: "Năng lượng sạch", desc: "Giảm phát thải CO₂" },
  { title: "Hiệu suất tối ưu", desc: "Công nghệ hiện đại" },
  { title: "An toàn & tin cậy", desc: "Tiêu chuẩn quốc tế" },
];

export const services = [
  {
    title: "Lắp đặt điện mặt trời áp mái",
    desc: "Giải pháp cho nhà xưởng, doanh nghiệp và hộ gia đình.",
    icon: "home",
  },
  {
    title: "Bảo trì hệ thống",
    desc: "Kiểm tra định kỳ, vệ sinh tấm pin, bảo dưỡng inverter.",
    icon: "wrench",
  },
  {
    title: "Giám sát vận hành",
    desc: "Theo dõi online 24/7, cảnh báo sự cố kịp thời.",
    icon: "monitor",
  },
  {
    title: "Solar Farm",
    desc: "Tư vấn, thiết kế và triển khai trang trại năng lượng.",
    icon: "farm",
  },
];

export const benefits = [
  { value: "20% - 30%", label: "Tiết kiệm chi phí" },
  { value: "99.5%", label: "Vận hành ổn định" },
  { value: "24/7", label: "Bảo trì chuyên nghiệp" },
  { value: "> 85%", label: "Hiệu suất tối ưu" },
  { value: "5 - 10 năm", label: "Bảo hành dài hạn" },
];

export const projects = [
  "Nhà máy cơ khí ABC",
  "Solar Farm Phú Yên",
  "Kho logistics Bình Dương",
  "Nhà xưởng dệt may XYZ",
  "Trung tâm thương mại DEF",
];

export const processSteps = [
  { num: "01", title: "Tiếp nhận yêu cầu", icon: "phone" },
  { num: "02", title: "Khảo sát hiện trường", icon: "search" },
  { num: "03", title: "Bảo trì & sửa chữa", icon: "wrench" },
  { num: "04", title: "Bàn giao & hướng dẫn", icon: "hand" },
  { num: "05", title: "Giám sát vận hành", icon: "chart" },
];

export const pricingTabs = [
  { id: "household", label: "Hộ gia đình", icon: "home" },
  { id: "business", label: "Doanh nghiệp", icon: "building" },
  { id: "factory", label: "Nhà xưởng", icon: "factory" },
  { id: "farm", label: "Solar Farm", icon: "sun" },
];

export const pricingPackages = [
  {
    name: "Gói Cơ bản",
    kwp: "5 kWp",
    savings: "~1.200.000 đ/tháng",
    price: "85.000.000 đ",
    features: ["12 tấm pin 550W", "Inverter Huawei", "Khung nhôm chịu lực", "Giám sát online"],
    popular: false,
  },
  {
    name: "Gói Tiêu chuẩn",
    kwp: "10 kWp",
    savings: "~2.400.000 đ/tháng",
    price: "165.000.000 đ",
    features: ["20 tấm pin 550W", "Inverter Sungrow", "Lắp đặt chuyên nghiệp", "Bảo hành 5 năm"],
    popular: true,
  },
  {
    name: "Gói Nâng cao",
    kwp: "20 kWp",
    savings: "~4.800.000 đ/tháng",
    price: "310.000.000 đ",
    features: ["40 tấm pin 550W", "Hệ thống 3 pha", "Pin lưu trữ tùy chọn", "Bảo trì 2 năm miễn phí"],
    popular: false,
  },
];

export const comparisonRows = [
  ["Công suất (kWp)", "5", "10", "20"],
  ["Số tấm pin (550W)", "10", "20", "40"],
  ["Inverter", "Huawei 5kW", "Sungrow 10kW", "Sungrow 20kW"],
  ["Khung giá", "Nhôm anodized", "Nhôm + thép", "Thép mạ kẽm"],
  ["Sản lượng/tháng", "~650 kWh", "~1.300 kWh", "~2.600 kWh"],
  ["Bảo hành", "5 năm", "5 năm", "10 năm"],
  ["Giá tham khảo", "85 triệu", "165 triệu", "310 triệu"],
];

export const specSections = [
  {
    num: 1,
    title: "QUY TRÌNH KHẢO SÁT",
    items: [
      "Tiếp nhận & lên lịch khảo sát",
      "Đo đạc mái & điều kiện lắp đặt",
      "Phân tích tiêu thụ điện",
      "Đề xuất cấu hình tối ưu",
      "Báo giá chi tiết",
    ],
  },
  {
    num: 2,
    title: "CẤU HÌNH HỆ THỐNG MẪU",
    items: [
      "Công suất: 500 kWp",
      "Sản lượng: ~650.000 kWh/năm",
      "Tuổi thọ tấm pin: 25+ năm",
      "Hiệu suất hệ thống: > 85%",
    ],
  },
  {
    num: 3,
    title: "THIẾT BỊ CHÍNH",
    items: ["Tấm pin: JA Solar / Longi", "Inverter: Huawei / Sungrow", "Tủ điện: Schneider"],
  },
  {
    num: 4,
    title: "YÊU CẦU DIỆN TÍCH MÁI",
    items: ["Diện tích: ~3.200 m²", "Độ dốc mái: 5° – 15°", "Hướng mái: Nam (tối ưu)"],
  },
  {
    num: 5,
    title: "HƯỚNG LẮP ĐẶT TỐI ƯU",
    items: ["Hướng Nam – Đông/Tây", "Tránh bóng che khuất", "Khoảng cách tấm pin hợp lý"],
  },
  {
    num: 6,
    title: "SƠ ĐỒ ĐẤU NỐI",
    items: [
      "Tấm pin → Inverter → Tủ AC",
      "→ Đồng hồ → Lưới điện quốc gia",
      "Giám sát online (web/app)",
    ],
  },
  {
    num: 7,
    title: "TIÊU CHUẨN AN TOÀN",
    items: ["IEC 61215 / IEC 61730", "TCVN về điện mặt trời", "An toàn lao động khi thi công"],
  },
];

export const specTable = [
  ["Tấm pin", "Mono 550W, hiệu suất > 21%", "Tier 1"],
  ["Inverter", "String / Central 3 pha", "IP65 trở lên"],
  ["Khung giá", "Nhôm / thép mạ kẽm", "Chống ăn mòn"],
  ["Cáp DC/AC", "Tiêu chuẩn TCVN", "Đúng tiết diện"],
  ["Giám sát", "Web + Mobile app", "Cảnh báo realtime"],
  ["Bảo hành", "5–10 năm thiết bị", "25 năm tấm pin"],
];

export const trustItems = [
  "Thiết bị chính hãng 100%",
  "Thi công chuyên nghiệp",
  "Hỗ trợ vay vốn",
  "Giám sát online 24/7",
  "Bảo trì miễn phí 2 năm",
];
