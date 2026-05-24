import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import excelSeed from "./excel-seed.json";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@khoatom.vn";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const hash = await bcrypt.hash(password, 10);

  await prisma.admin.upsert({
    where: { email },
    update: { passwordHash: hash },
    create: { email, passwordHash: hash, name: "Quản trị KHOATOM" },
  });

  await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      companyName: "CÔNG TY TNHH TMDV CÔNG NGHIỆP KHOATOM",
      brandName: "KHOATOM",
      tagline: "Năng lượng sạch – Tương lai xanh",
      heroTitleBlue: "GIẢI PHÁP ĐIỆN MẶT TRỜI ÁP MÁI",
      heroTitleRed: "& NĂNG LƯỢNG BỀN VỮNG CHO DOANH NGHIỆP",
      heroSubtitle: "Tư vấn – thiết kế – thi công – bảo trì hệ thống điện mặt trời trọn gói.",
      heroImage: "/hero.png",
      logoUrl: "/logo.jpg",
      phone1: "0909.123.456",
      phone2: "0918.765.432",
      email: "info@khoatom.com",
      address: "Khu công nghiệp VSIP II, Bình Dương",
      website: "khoatom.io.vn",
      hours: "Thứ 2 – Thứ 7: 8:00 – 17:30",
      heroHighlights: "Tiết kiệm chi phí điện,Vận hành ổn định,Phát triển bền vững",
      pricingHeroTitle: "Bảng báo giá lắp đặt điện mặt trời",
      pricingHeroSubtitle: "Giải pháp tối ưu chi phí – Hiệu quả dài lâu – Hoàn vốn nhanh",
      specsHeroTitle: "THÔNG SỐ LẮP ĐẶT & CẤU HÌNH HỆ THỐNG",
      specsHeroSubtitle:
        "KHOATOM cung cấp giải pháp điện mặt trời áp mái tối ưu, hiệu suất cao cho doanh nghiệp và nhà xưởng.",
      ctaText: "Nhận tư vấn",
    },
  });

  const navDefaults = [
    { label: "Trang chủ", href: "/", sortOrder: 1 },
    { label: "Dịch vụ", href: "/dich-vu", sortOrder: 2 },
    { label: "Dự án", href: "/#du-an", sortOrder: 3 },
    { label: "Báo giá", href: "/bao-gia", sortOrder: 4 },
    { label: "Bảo trì", href: "/#bao-tri", sortOrder: 5 },
    { label: "Giới thiệu", href: "/#gioi-thieu", sortOrder: 6 },
    { label: "Liên hệ", href: "/#lien-he", sortOrder: 7 },
  ];

  if ((await prisma.navItem.count()) === 0) {
    await prisma.navItem.createMany({ data: navDefaults });
  } else {
    for (const n of navDefaults) {
      await prisma.navItem.updateMany({
        where: { label: n.label },
        data: { href: n.href, active: true },
      });
    }
  }

  if ((await prisma.service.count()) === 0) {
    await prisma.service.createMany({
      data: [
        { title: "Lắp đặt điện mặt trời áp mái", description: "Giải pháp cho nhà xưởng, doanh nghiệp và hộ gia đình.", icon: "home", sortOrder: 1 },
        { title: "Bảo trì hệ thống", description: "Kiểm tra định kỳ, vệ sinh tấm pin, bảo dưỡng inverter.", icon: "wrench", sortOrder: 2 },
        { title: "Giám sát vận hành", description: "Theo dõi online 24/7, cảnh báo sự cố kịp thời.", icon: "monitor", sortOrder: 3 },
        { title: "Solar Farm", description: "Tư vấn, thiết kế và triển khai trang trại năng lượng.", icon: "farm", sortOrder: 4 },
      ],
    });
  }

  if ((await prisma.benefit.count()) === 0) {
    await prisma.benefit.createMany({
      data: [
        { value: "20% - 30%", label: "Tiết kiệm chi phí", sortOrder: 1 },
        { value: "99.5%", label: "Vận hành ổn định", sortOrder: 2 },
        { value: "24/7", label: "Bảo trì chuyên nghiệp", sortOrder: 3 },
        { value: "> 85%", label: "Hiệu suất tối ưu", sortOrder: 4 },
        { value: "5 - 10 năm", label: "Bảo hành dài hạn", sortOrder: 5 },
      ],
    });
  }

  if ((await prisma.pricingPackage.count()) === 0) {
    await prisma.pricingPackage.createMany({
      data: [
        {
          name: "Gói Cơ bản",
          kwp: "5 kWp",
          savings: "~1.200.000 đ/tháng",
          price: "85.000.000 đ",
          features: "12 tấm pin 550W\nInverter Huawei\nKhung nhôm chịu lực\nGiám sát online",
          sortOrder: 1,
        },
        {
          name: "Gói Tiêu chuẩn",
          kwp: "10 kWp",
          savings: "~2.400.000 đ/tháng",
          price: "165.000.000 đ",
          features: "20 tấm pin 550W\nInverter Sungrow\nLắp đặt chuyên nghiệp\nBảo hành 5 năm",
          popular: true,
          sortOrder: 2,
        },
        {
          name: "Gói Nâng cao",
          kwp: "20 kWp",
          savings: "~4.800.000 đ/tháng",
          price: "310.000.000 đ",
          features: "40 tấm pin 550W\nHệ thống 3 pha\nPin lưu trữ tùy chọn\nBảo trì 2 năm miễn phí",
          sortOrder: 3,
        },
      ],
    });
  }

  if ((await prisma.comparisonRow.count()) === 0) {
    await prisma.comparisonRow.createMany({
      data: [
        { category: "Công suất (kWp)", col1: "5", col2: "10", col3: "20", sortOrder: 1 },
        { category: "Số tấm pin (550W)", col1: "10", col2: "20", col3: "40", sortOrder: 2 },
        { category: "Inverter", col1: "Huawei 5kW", col2: "Sungrow 10kW", col3: "Sungrow 20kW", sortOrder: 3 },
        { category: "Giá tham khảo", col1: "85 triệu", col2: "165 triệu", col3: "310 triệu", sortOrder: 6 },
      ],
    });
  }

  if ((await prisma.specSection.count()) === 0) {
    const specs = [
      {
        num: 1,
        title: "QUY TRÌNH KHẢO SÁT",
        items: [
          "Tiếp nhận yêu cầu",
          "Khảo sát thực tế & đo đạc",
          "Phân tích dữ liệu & đề xuất giải pháp",
          "Báo giá & hiệu quả đầu tư",
          "Ký kết & triển khai",
        ],
      },
      {
        num: 2,
        title: "CẤU HÌNH HỆ THỐNG MẪU",
        items: [
          "Hệ thống hòa lưới (Grid-tie)",
          "Công suất: 500 kWp",
          "Sản lượng: ~650.000 kWh/năm",
          "Tỷ suất hiệu suất: > 85%",
          "Tuổi thọ tấm pin: 25+ năm",
        ],
      },
      {
        num: 3,
        title: "THIẾT BỊ CHÍNH",
        items: [
          "Tấm pin: JA Solar / Longi (Tier 1)",
          "Inverter: Huawei / Sungrow",
          "Tủ điện AC/DC: Schneider / LS",
        ],
      },
      {
        num: 4,
        title: "YÊU CẦU DIỆN TÍCH MÁI",
        items: [
          "Diện tích khả dụng: ~3.200 m²",
          "Độ dốc mái: 5° – 15°",
          "Kết cấu: Mái tôn / bê tông",
        ],
      },
      {
        num: 5,
        title: "HƯỚNG LẮP ĐẶT TỐI ƯU",
        items: [
          "Hướng Nam (Bắc bán cầu)",
          "Góc nghiêng tối ưu theo vĩ độ",
          "Tránh bóng che từ công trình lân cận",
        ],
      },
      { num: 6, title: "SƠ ĐỒ ĐẤU NỐI", items: [] },
      {
        num: 7,
        title: "TIÊU CHUẨN AN TOÀN",
        items: [
          "IEC 61215 / IEC 61730",
          "TCVN về hệ thống điện mặt trời",
          "Quy trình an toàn khi thi công",
        ],
      },
    ];
    for (const s of specs) {
      await prisma.specSection.create({
        data: { num: s.num, title: s.title, items: JSON.stringify(s.items), sortOrder: s.num },
      });
    }
  }

  const specTableData = [
    { category: "Tấm pin", spec: "Mono 550W, hiệu suất > 21%", note: "Tier 1", sortOrder: 1 },
    { category: "Inverter", spec: "String / Central 3 pha", note: "IP65 trở lên", sortOrder: 2 },
    { category: "Khung giá", spec: "Nhôm / thép mạ kẽm", note: "Chống ăn mòn", sortOrder: 3 },
    { category: "Cáp DC/AC", spec: "Tiêu chuẩn TCVN", note: "Đúng tiết diện", sortOrder: 4 },
    { category: "Giám sát", spec: "Web + Mobile app", note: "Cảnh báo realtime", sortOrder: 5 },
    { category: "Bảo hành", spec: "5–10 năm thiết bị", note: "25 năm tấm pin", sortOrder: 6 },
  ];
  if ((await prisma.specTableRow.count()) < specTableData.length) {
    await prisma.specTableRow.deleteMany();
    await prisma.specTableRow.createMany({ data: specTableData });
  }

  if ((await prisma.processStep.count()) === 0) {
    await prisma.processStep.createMany({
      data: [
        { stepNumber: 1, title: "Tiếp nhận yêu cầu", sortOrder: 1 },
        { stepNumber: 2, title: "Khảo sát hiện trường", sortOrder: 2 },
        { stepNumber: 3, title: "Bảo trì & sửa chữa", sortOrder: 3 },
        { stepNumber: 4, title: "Bàn giao & hướng dẫn", sortOrder: 4 },
        { stepNumber: 5, title: "Giám sát vận hành", sortOrder: 5 },
      ],
    });
  }

  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: [
        { title: "Nhà máy cơ khí ABC", location: "Bình Dương", capacity: "500 kWp", sortOrder: 1 },
        { title: "Solar Farm Phú Yên", location: "Phú Yên", capacity: "2 MWp", sortOrder: 2 },
        { title: "Kho logistics XYZ", location: "Đồng Nai", capacity: "300 kWp", sortOrder: 3 },
      ],
    });
  }

  // Dữ liệu máy tính giá điện từ Excel (4 sheet + giải thích)
  await prisma.evnElectricityRate.deleteMany();
  await prisma.calculatorParam.deleteMany();
  await prisma.calculatorBatteryRow.deleteMany();
  await prisma.customerInputField.deleteMany();
  await prisma.calculatorDocRow.deleteMany();

  await prisma.evnElectricityRate.createMany({ data: excelSeed.evn });
  await prisma.calculatorParam.createMany({ data: excelSeed.calculatorParams });
  await prisma.calculatorBatteryRow.createMany({ data: excelSeed.batteryRows });
  await prisma.customerInputField.createMany({ data: excelSeed.fields });
  await prisma.calculatorDocRow.createMany({ data: excelSeed.docs });

  console.log(
    `   Excel: ${excelSeed.evn.length} EVN, ${excelSeed.calculatorParams.length} tham số, ${excelSeed.batteryRows.length} dòng pin, ${excelSeed.fields.length} ô nhập, ${excelSeed.docs.length} giải thích`,
  );

  console.log("✅ Seed hoàn tất");
  console.log(`   Đăng nhập admin: ${email} / ${password}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
