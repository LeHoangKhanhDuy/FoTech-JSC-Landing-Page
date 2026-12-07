import type { SiteContent } from '@/types';

// Toàn bộ nội dung trang. Đổi cho từng khách tại đây.
// stats và feedback là DỮ LIỆU MẪU, thay bằng số liệu thật trước khi chạy chính thức.
export const content: SiteContent = {
  company: 'FoTech Solutions',
  logo: { main: 'Fo', accent: 'Tech Solutions' },
  slides: [
    {
      title: 'Website và phần mềm cho doanh nghiệp vừa và nhỏ',
      text: 'Bạn nhận báo giá theo từng hạng mục, duyệt bản mẫu trước khi lập trình và xem tiến độ mỗi tuần.',
      cta: { label: 'Gửi yêu cầu báo giá', href: '/lien-he' },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/hero.jpg`, alt: 'Đội ngũ cùng làm việc trên laptop' },
    },
    {
      title: 'Thấy bản mẫu trước, lập trình sau',
      text: 'Mỗi bước đều có thứ để bạn xem và duyệt, nên không phải chờ đến cuối mới biết sản phẩm ra sao.',
      cta: { label: 'Xem lịch dự án mẫu', href: '/quy-trinh' },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/slide-meeting.jpg`, alt: 'Buổi trình bày phương án trong phòng họp' },
    },
    {
      title: 'Một đầu mối từ thiết kế đến vận hành',
      text: 'Website, ứng dụng, phần mềm quản lý và hạ tầng máy chủ do cùng một đội phụ trách.',
      cta: { label: 'Xem dịch vụ', href: '/dich-vu' },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/slide-desk.jpg`, alt: 'Bàn làm việc với hai màn hình hiển thị mã nguồn' },
    },
  ],
  stats: [
    { value: '8+', label: 'Năm kinh nghiệm' },
    { value: '120+', label: 'Dự án đã bàn giao' },
    { value: '95%', label: 'Khách hàng quay lại' },
    { value: '24/7', label: 'Hỗ trợ kỹ thuật' },
  ],
  about: {
    title: 'Đội ngũ nhỏ gọn, làm việc trực tiếp với bạn',
    text: 'FoTech Solutions được thành lập với mục tiêu giúp doanh nghiệp vừa và nhỏ tiếp cận công nghệ một cách dễ hiểu, đúng chi phí và đúng tiến độ.',
    checks: ['Báo giá rõ ràng, không phát sinh ẩn', 'Bàn giao mã nguồn đầy đủ', 'Bảo hành 12 tháng sau nghiệm thu'],
    image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/about.jpg`, alt: 'Nhóm dự án trao đổi tại văn phòng' },
    cards: [
      { title: 'Sứ mệnh', text: 'Đưa công nghệ thành công cụ tăng trưởng, không phải gánh nặng.' },
      { title: 'Tầm nhìn', text: 'Đối tác số tin cậy hàng đầu của doanh nghiệp Việt.' },
      { title: 'Giá trị', text: 'Trung thực, trách nhiệm và làm đến nơi đến chốn.' },
    ],
  },
  services: [
    { slug: 'thiet-ke-website', intro: 'Website là nơi khách tìm hiểu bạn trước khi gọi điện. Chúng tôi dựng bố cục theo đúng điều khách của bạn cần biết, rồi mới đến phần trang trí.', includes: ['Thiết kế bố cục và giao diện để bạn duyệt', 'Hiển thị tốt trên điện thoại', 'Thiết lập SEO cơ bản và đo lượt truy cập', 'Hướng dẫn tự sửa nội dung'], image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/service-web.jpg`, alt: 'Laptop hiển thị mã nguồn' }, title: 'Thiết kế website', text: 'Website giới thiệu, bán hàng chuẩn SEO, hiển thị tốt trên điện thoại.' },
    { slug: 'ung-dung-di-dong', intro: 'Ứng dụng phù hợp khi người dùng cần quay lại thường xuyên: đặt hàng, đặt lịch, chấm công hay làm việc ngoài hiện trường.', includes: ['Chốt các màn hình chính bằng bản mẫu bấm được', 'Phát triển cho iOS và Android', 'Hỗ trợ đưa lên App Store và Google Play', 'Trang quản trị nếu cần'], image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/service-mobile.jpg`, alt: 'Điện thoại với các ứng dụng' }, title: 'Ứng dụng di động', text: 'App iOS và Android cho khách hàng hoặc đội ngũ nội bộ.' },
    { slug: 'phan-mem-quan-ly', intro: 'Khi bảng tính bắt đầu rối, phần mềm riêng giúp dữ liệu nằm một chỗ và mỗi người chỉ thấy phần việc của mình.', includes: ['Khảo sát quy trình đang làm', 'Phân quyền theo vai trò', 'Nhập dữ liệu cũ từ bảng tính', 'Đào tạo người dùng'], image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/service-software.jpg`, alt: 'Bảng điều khiển phần mềm quản lý' }, title: 'Phần mềm quản lý', text: 'CRM, kho, bán hàng, nhân sự, may đo theo quy trình của bạn.' },
    { slug: 'ha-tang-dam-may', intro: 'Chúng tôi lo máy chủ chạy ổn định và có bản sao lưu dùng được, để bạn không phải trực đêm khi hệ thống gặp sự cố.', includes: ['Triển khai và cấu hình máy chủ', 'Sao lưu định kỳ và thử khôi phục', 'Giám sát, cảnh báo khi có lỗi', 'Rà soát chi phí hằng tháng'], image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/service-cloud.jpg`, alt: 'Tủ máy chủ trong trung tâm dữ liệu' }, title: 'Hạ tầng đám mây', text: 'Triển khai, giám sát, sao lưu và tối ưu chi phí máy chủ.' },
    { slug: 'digital-marketing', intro: 'Làm marketing mà không đo được thì khó biết tiền đi đâu. Chúng tôi đặt mục tiêu đo được trước khi chạy.', includes: ['SEO nội dung và kỹ thuật', 'Quảng cáo tìm kiếm và mạng xã hội', 'Theo dõi chuyển đổi', 'Báo cáo định kỳ dễ đọc'], image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/service-marketing.jpg`, alt: 'Biểu đồ phân tích lượt truy cập' }, title: 'Digital marketing', text: 'SEO, quảng cáo và đo lường hiệu quả bằng số liệu.' },
    { slug: 'tu-van-chuyen-doi-so', intro: 'Không phải việc nào cũng cần phần mềm mới. Buổi tư vấn giúp bạn biết nên làm gì trước, việc gì chưa cần.', includes: ['Khảo sát hiện trạng', 'Danh sách việc ưu tiên', 'Ước tính chi phí từng giai đoạn', 'Gợi ý công cụ có sẵn nếu đủ dùng'], image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/service-consulting.jpg`, alt: 'Hai đồng nghiệp ăn mừng kết quả' }, title: 'Tư vấn chuyển đổi số', text: 'Khảo sát hiện trạng và lập lộ trình phù hợp ngân sách.' },
  ],
  process: [
    { start: 1, weeks: 1, deliverable: 'Bản mô tả phạm vi và báo giá theo hạng mục', title: 'Khảo sát', text: 'Lắng nghe nhu cầu, chốt phạm vi và mục tiêu.' },
    { start: 2, weeks: 2, deliverable: 'Bản mẫu giao diện để duyệt', title: 'Thiết kế', text: 'Dựng bản mẫu để bạn duyệt trước khi lập trình.' },
    { start: 4, weeks: 4, deliverable: 'Bản chạy thử cập nhật hằng tuần', title: 'Phát triển', text: 'Làm theo từng đợt, bạn xem tiến độ hàng tuần.' },
    { start: 8, weeks: 1, deliverable: 'Mã nguồn, tài liệu và buổi hướng dẫn', title: 'Vận hành', text: 'Bàn giao, đào tạo và hỗ trợ lâu dài.' },
  ],
  feedback: [
    { quote: 'Website mới giúp chúng tôi nhận được nhiều yêu cầu báo giá hơn hẳn.', name: 'Khách hàng A', role: 'Giám đốc, công ty nội thất' },
    { quote: 'Đội ngũ phản hồi nhanh, giải thích dễ hiểu, giao đúng hẹn.', name: 'Khách hàng B', role: 'Trưởng phòng vận hành' },
    { quote: 'Phần mềm kho giảm hẳn sai sót và thời gian kiểm kê.', name: 'Khách hàng C', role: 'Chủ chuỗi bán lẻ' },
  ],
  contact: {
    address: '123 Đường Mẫu, Quận 1, TP. Hồ Chí Minh',
    phone: '0900 000 000',
    email: 'hello@example.com',
  },
};
