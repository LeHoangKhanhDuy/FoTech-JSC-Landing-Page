import targetIcon from "@/assets/webdesign/webdesign-icon-target.webp";
import screenIcon from "@/assets/webdesign/webdesign-icon-screen.webp";
import gearIcon from "@/assets/webdesign/webdesign-icon-gear.webp";
import chartIcon from "@/assets/webdesign/webdesign-icon-chart.webp";
import chatIcon from "@/assets/webdesign/webdesign-icon-chat.webp";
import shieldIcon from "@/assets/webdesign/webdesign-icon-shield.webp";
import databaseIcon from "@/assets/webdesign/webdesign-icon-database.webp";
import ideaIcon from "@/assets/webdesign/webdesign-icon-idea.webp";
import codeArt from "@/assets/webdesign/webdesign-art-code.webp";
import dashboardArt from "@/assets/webdesign/webdesign-art-dashboard.webp";
import growthArt from "@/assets/webdesign/webdesign-art-growth.webp";
import checklistArt from "@/assets/webdesign/webdesign-art-checklist.webp";
import supportArt from "@/assets/webdesign/webdesign-art-support.webp";

export const webDesignBenefits = [
  {
    title: "Thiết kế theo nhu cầu",
    description: "Giao diện được thiết kế riêng, phù hợp với lĩnh vực và mục tiêu của doanh nghiệp.",
    image: targetIcon,
    imageAlt: "Minh họa mục tiêu thiết kế website",
  },
  {
    title: "Chuẩn UX/UI hiện đại",
    description: "Trải nghiệm rõ ràng, thân thiện trên máy tính, máy tính bảng và điện thoại.",
    image: screenIcon,
    imageAlt: "Minh họa giao diện website đa thiết bị",
  },
  {
    title: "Dễ dàng quản trị",
    description: "Cấu trúc nội dung trực quan để đội ngũ có thể chủ động cập nhật website.",
    image: gearIcon,
    imageAlt: "Minh họa công cụ quản trị website",
  },
  {
    title: "Tối ưu SEO & hiệu suất",
    description: "Nền tảng gọn nhẹ, cấu trúc thân thiện với công cụ tìm kiếm và tốc độ tải trang.",
    image: chartIcon,
    imageAlt: "Minh họa phân tích hiệu suất website",
  },
];

export const webDesignSteps = [
  {
    number: "01",
    title: "Tiếp nhận yêu cầu",
    description: "Trao đổi mục tiêu, khách hàng và nội dung để thống nhất hướng triển khai.",
    image: chatIcon,
    imageAlt: "Minh họa trao đổi yêu cầu thiết kế",
  },
  {
    number: "02",
    title: "Thiết kế giao diện",
    description: "Phác thảo bố cục, chọn phong cách và tinh chỉnh giao diện theo nhận diện.",
    image: screenIcon,
    imageAlt: "Minh họa thiết kế giao diện website",
  },
  {
    number: "03",
    title: "Lập trình & triển khai",
    description: "Xây dựng các trang, tích hợp nội dung và tối ưu hiển thị đa thiết bị.",
    image: codeArt,
    imageAlt: "Minh họa lập trình và triển khai website",
  },
  {
    number: "04",
    title: "Kiểm tra & bàn giao",
    description: "Rà soát trải nghiệm, hướng dẫn quản trị và bàn giao website hoàn chỉnh.",
    image: checklistArt,
    imageAlt: "Minh họa kiểm tra và bàn giao website",
  },
];

export const webDesignProjects = [
  {
    title: "Website doanh nghiệp",
    category: "Giới thiệu · Dịch vụ · Tư vấn",
    description: "Concept giao diện cho doanh nghiệp cần giới thiệu thương hiệu và dịch vụ.",
    image: dashboardArt,
    imageAlt: "Minh họa concept website doanh nghiệp",
    theme: "from-blue-100 via-sky-50 to-indigo-100",
    tag: "CONCEPT 01",
  },
  {
    title: "Website bán hàng",
    category: "Thương mại điện tử · Sản phẩm",
    description: "Concept cửa hàng trực tuyến với danh mục và hành trình mua hàng rõ ràng.",
    image: growthArt,
    imageAlt: "Minh họa concept website bán hàng",
    theme: "from-orange-100 via-amber-50 to-rose-100",
    tag: "CONCEPT 02",
  },
  {
    title: "Website dịch vụ",
    category: "Y tế · Đặt lịch · Quản lý",
    description: "Concept website dịch vụ tập trung vào thông tin và thao tác đặt lịch.",
    image: supportArt,
    imageAlt: "Minh họa concept website dịch vụ",
    theme: "from-teal-100 via-cyan-50 to-blue-100",
    tag: "CONCEPT 03",
  },
];

export const webDesignTypes = [
  { title: "Website doanh nghiệp", description: "Giới thiệu công ty, sản phẩm và dịch vụ.", image: screenIcon, alt: "Website doanh nghiệp" },
  { title: "Website bán hàng", description: "Danh mục sản phẩm và trải nghiệm đặt mua.", image: targetIcon, alt: "Website bán hàng" },
  { title: "Website dịch vụ", description: "Đặt lịch, tư vấn và chăm sóc khách hàng.", image: chatIcon, alt: "Website dịch vụ" },
  { title: "Website giáo dục", description: "Khóa học, tài liệu và thông tin học viên.", image: ideaIcon, alt: "Website giáo dục" },
  { title: "Website y tế", description: "Đặt lịch khám và giới thiệu dịch vụ chăm sóc.", image: shieldIcon, alt: "Website y tế" },
  { title: "Website theo yêu cầu", description: "Tính năng và giao diện theo nghiệp vụ riêng.", image: databaseIcon, alt: "Website theo yêu cầu" },
];

export const webDesignFaqs = [
  {
    question: "Thời gian hoàn thành website là bao lâu?",
    answer: "Thời gian tùy thuộc vào số lượng trang, tính năng và mức độ sẵn sàng của nội dung. FoTech sẽ thống nhất mốc triển khai sau khi trao đổi yêu cầu.",
  },
  {
    question: "Chi phí thiết kế website được tính như thế nào?",
    answer: "Chi phí được tư vấn theo phạm vi giao diện, tính năng, nội dung và yêu cầu tích hợp của từng dự án. Bạn có thể gửi yêu cầu để nhận phương án phù hợp.",
  },
  {
    question: "Website có được tối ưu cho điện thoại không?",
    answer: "Có. Giao diện được thiết kế responsive để bố cục và thao tác phù hợp trên màn hình máy tính, máy tính bảng và điện thoại.",
  },
  {
    question: "Tôi có thể tự cập nhật nội dung sau khi bàn giao không?",
    answer: "Phương án quản trị được thống nhất theo dự án. Đội ngũ sẽ hướng dẫn cách cập nhật nội dung và sử dụng các phần được bàn giao.",
  },
  {
    question: "FoTech có thể phát triển thêm tính năng riêng không?",
    answer: "Có thể trao đổi các tính năng và tích hợp cần thiết trong giai đoạn tiếp nhận yêu cầu để xác định phạm vi phù hợp.",
  },
];
