import { ServiceTabItemData } from "@/modules/pricing/types/pricing-types";
import reactLogo from "@/assets/fotech/reacticon.png";
import htmlLogo from "@/assets/fotech/HTML5_logo_and_wordmark.svg.png";
import cssLogo from "@/assets/fotech/CSS3_logo_and_wordmark.svg.png";
import tsLogo from "@/assets/fotech/Typescript_logo_2020.svg.png";
import laravelLogo from "@/assets/fotech/Laravel.svg.png";
import dotnetLogo from "@/assets/fotech/.netlogo.png";
import phpLogo from "@/assets/fotech/PHP-logo.svg.png";
import csharpLogo from "@/assets/fotech/Csharp_Logo.png";

const tech = {
  react: { name: "React", logo: reactLogo },
  html: { name: "HTML5", logo: htmlLogo },
  css: { name: "CSS3", logo: cssLogo },
  ts: { name: "TypeScript", logo: tsLogo },
  laravel: { name: "Laravel", logo: laravelLogo },
  dotnet: { name: ".NET", logo: dotnetLogo },
  php: { name: "PHP", logo: phpLogo },
  csharp: { name: "C#", logo: csharpLogo },
};

export const servicesTabData: ServiceTabItemData[] = [
  {
    id: "website",
    tabLabel: "Thiết kế Website",
    title: "Giải pháp Website Doanh nghiệp Cao cấp",
    subtitle:
      'Kiến tạo "mặt tiền số" chuẩn UI/UX, tối ưu hiệu năng và tỷ lệ chuyển đổi (CRO) cho mô hình B2B & B2C.',
    bullets: [
      "Thiết kế giao diện độc quyền, thể hiện chính xác định vị và bộ nhận diện thương hiệu",
      "Tối ưu Core Web Vitals (tốc độ tải trang) và kiến trúc chuẩn SEO lên top Google",
      "Tích hợp CMS quản trị trực quan, luồng thu thập Lead tự động và Chatbot AI",
      "Triển khai hạ tầng bảo mật WAF đa tầng, chống tấn công DDoS và sao lưu 24/7",
    ],
    brands: [
      tech.react,
      tech.html,
      tech.css,
      tech.ts,
      tech.laravel,
      tech.dotnet,
    ],
    buttonText: "Khám phá dịch vụ thiết kế",
    href: "/app/webdesign",
    badge: "Website B2B Chuyên Nghiệp",
    previewType: "website",
  },
  {
    id: "fohrm",
    tabLabel: "Quản trị Nhân sự",
    title: "Nền tảng Quản trị Nhân sự (FoHRM)",
    subtitle:
      "Số hóa toàn diện vòng đời nhân sự: Chấm công đa chi nhánh, tính lương tự động và quản trị hiệu suất.",
    bullets: [
      "Chấm công linh hoạt qua định vị GPS, IP WiFi và nhận diện khuôn mặt AI (FaceID)",
      "Tự động hóa hoàn toàn bảng lương phức tạp, quản lý BHXH và Thuế TNCN chuẩn xác 100%",
      "Xây dựng văn phòng không giấy tờ (Paperless) với quy trình duyệt đơn từ trực tuyến",
      "Dashboard HR Analytics cung cấp báo cáo theo thời gian thực, hỗ trợ ban lãnh đạo ra quyết định",
    ],
    brands: [
      tech.react,
      tech.ts,
      tech.laravel,
      tech.php,
    ],
    buttonText: "Trải nghiệm FoHRM",
    href: "/app/fohrm",
    badge: "FoHRM Platform AI",
    previewType: "fohrm",
  },
  {
    id: "fomed",
    tabLabel: "Quản lý Phòng khám",
    title: "Nền tảng Quản lý Phòng khám (FoMed)",
    subtitle:
      "Chuyển đổi số vận hành y tế: Quản lý bệnh án điện tử, kiểm soát kho dược và tối ưu luồng bệnh nhân.",
    bullets: [
      "Số hóa bệnh án điện tử (EMR), tra cứu nhanh lịch sử khám chữa bệnh với độ bảo mật cao",
      "Điều phối lịch hẹn thông minh, giảm thiểu thời gian chờ đợi và nâng cao trải nghiệm",
      "Kiểm soát chặt chẽ quy trình xuất/nhập kho dược, tự động cảnh báo thuốc cận date",
      "Quản lý tài chính minh bạch, hỗ trợ xuất hóa đơn điện tử và liên thông dữ liệu chuẩn Bộ Y tế",
    ],
    brands: [
      tech.react,
      tech.ts,
      tech.dotnet,
      tech.csharp,
    ],
    buttonText: "Triển khai FoMed",
    href: "/app/fomed",
    badge: "FoMed Healthcare EMR",
    previewType: "fomed",
  },
  {
    id: "fosales",
    tabLabel: "Bán hàng POS",
    title: "Phần mềm bán hàng tại quầy (FoSales)",
    subtitle: "Từ lúc quét sản phẩm đến khi trả tiền thừa, thu ngân thao tác trên một màn hình.",
    bullets: [
      "Mở nhiều hóa đơn song song và tự lưu nháp trong trình duyệt",
      "Tìm theo tên, SKU hoặc quét mã vạch, kiểm tra cảnh báo tồn kho",
      "Chọn khách thành viên, thêm ghi chú và giảm giá theo số tiền hoặc phần trăm",
      "Nhận tiền mặt, chuyển khoản QR, thẻ hoặc ví điện tử",
    ],
    brands: [],
    buttonText: "Khám phá FoSales",
    href: "/app/fosales",
    badge: "FoSales POS",
    previewType: "fosales",
  },
  {
    id: "custom",
    tabLabel: "Custom",
    title: "Phát triển Phần mềm Đặc thù (Custom App)",
    subtitle:
      "Tư vấn và phát triển giải pháp phần mềm chuyên biệt, giải quyết triệt để bài toán nghiệp vụ phức tạp.",
    bullets: [
      "Thiết kế và lập trình Web/Mobile App theo đúng luồng vận hành riêng của từng doanh nghiệp",
      "Tích hợp API sâu rộng với các hệ thống lõi (ERP, CRM, Cổng thanh toán, Logistics)",
      "Ứng dụng kiến trúc Microservices chịu tải cao, đảm bảo khả năng mở rộng quy mô tức thì",
      "Đội ngũ chuyên gia đồng hành sát sao từ khâu khảo sát, phân tích đến chuyển giao vận hành",
    ],
    brands: [
      tech.react,
      tech.html,
      tech.css,
      tech.ts,
      tech.laravel,
      tech.dotnet,
    ],
    buttonText: "Nhận tư vấn ngay",
    badge: "Custom Enterprise System",
    previewType: "custom",
  },
];
