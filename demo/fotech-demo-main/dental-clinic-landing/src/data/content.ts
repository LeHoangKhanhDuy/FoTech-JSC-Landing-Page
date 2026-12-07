import type { Clinic } from "@/types";

// Toàn bộ nội dung trang. Đổi cho từng phòng khám tại đây.
// TÊN, ĐỊA CHỈ, GIỜ MỞ CỬA, GIÁ đều là DỮ LIỆU MẪU. Thông tin y tế phải được bác sĩ duyệt trước khi đăng.
export const clinic: Clinic = {
  name: "Nha khoa An Nhiên",
  phone: "0900 000 000",
  address: "123 Đường Mẫu, Quận 1, TP. Hồ Chí Minh",
  hours: [
    { days: "Thứ 2 đến Thứ 7", time: "8:00 – 20:00" },
    { days: "Chủ nhật", time: "8:00 – 12:00" },
  ],
  slides: [
    {
      title: "Khám răng hàm mặt, báo giá trước khi làm",
      text: "Bác sĩ khám, giải thích trên phim chụp và gửi bạn kế hoạch điều trị kèm chi phí. Bạn đồng ý mới bắt đầu.",
      cta: { label: "Đặt lịch khám", href: "/dat-lich" },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/hero.jpg`, alt: "Bác sĩ giải thích phim chụp cho bệnh nhân trên ghế nha" },
    },
    {
      title: "Lần đầu đến khám, bạn biết trước từng bước",
      text: "Đặt lịch, khám và chụp phim, nhận kế hoạch, rồi mới quyết định điều trị.",
      cta: { label: "Xem quy trình khám", href: "/gioi-thieu" },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/slide-room.jpg`, alt: "Phòng khám sáng với hai ghế nha khoa" },
    },
    {
      title: "Xem giá tham khảo ngay trên trang",
      text: "Cạo vôi, trám răng, nhổ răng khôn, implant và niềng răng đều có mức giá để bạn cân nhắc trước.",
      cta: { label: "Xem bảng giá", href: "/bang-gia" },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/slide-doctor.jpg`, alt: "Nha sĩ cầm dụng cụ khám răng" },
    },
  ],
  gallery: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/clinic.jpg`, alt: "Phòng điều trị với ghế nha khoa" },
  services: [
    { slug: "nieng-rang", intro: "Niềng răng dịch chuyển răng từ từ về đúng vị trí, vừa cải thiện khớp cắn vừa giúp vệ sinh dễ hơn.", signs: ["Răng chen chúc hoặc thưa", "Hô, móm, khớp cắn lệch", "Khó vệ sinh do răng mọc chồng"], stages: ["Khám, chụp phim, lấy dấu răng", "Lên kế hoạch và báo thời gian dự kiến", "Gắn mắc cài hoặc nhận khay", "Tái khám định kỳ", "Đeo hàm duy trì sau khi tháo"], prices: ["Niềng răng mắc cài", "Niềng khay trong suốt"], title: "Niềng răng", text: "Mắc cài hoặc khay trong suốt, chỉnh răng chen chúc, hô, móm.", image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/braces.jpg`, alt: "Người đeo khay niềng trong suốt" } },
    { slug: "trong-rang-implant", intro: "Implant là trụ đặt trong xương hàm để đỡ răng sứ, dùng thay cho răng đã mất.", signs: ["Mất một hoặc nhiều răng", "Răng giả tháo lắp lỏng, khó ăn nhai"], stages: ["Khám, chụp phim đánh giá xương hàm", "Đặt trụ implant", "Chờ trụ tích hợp với xương, thường vài tháng", "Gắn mão sứ", "Tái khám định kỳ"], prices: ["Implant (trụ và mão)", "Mão răng sứ"], title: "Trồng răng implant", text: "Thay răng đã mất bằng trụ implant và mão sứ.", image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/implant.jpg`, alt: "Mô hình răng có trụ implant" } },
    { slug: "nho-rang-khon", intro: "Răng khôn mọc lệch có thể gây đau, viêm lợi hoặc làm hỏng răng bên cạnh. Bác sĩ xem phim trước khi quyết định có nhổ hay không.", signs: ["Đau, sưng ở góc hàm", "Lợi trùm viêm tái đi tái lại", "Phim cho thấy răng mọc lệch hoặc ngầm"], stages: ["Khám và chụp phim", "Hỏi bệnh sử và thuốc đang dùng", "Gây tê và nhổ răng", "Hướng dẫn chăm sóc, kê thuốc", "Hẹn cắt chỉ hoặc tái khám"], prices: ["Nhổ răng khôn mọc thẳng", "Nhổ răng khôn mọc lệch, ngầm"], title: "Nhổ răng khôn, tiểu phẫu", text: "Răng khôn mọc lệch, mọc ngầm và các tiểu phẫu vùng hàm mặt.", image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/wisdom.jpg`, alt: "Bác sĩ xem phim chụp răng" } },
    { slug: "dieu-tri-tong-quat", intro: "Khám định kỳ giúp phát hiện sâu răng và viêm nướu khi còn nhỏ, điều trị đơn giản và ít tốn kém hơn.", signs: ["Ê buốt, đau khi ăn đồ nóng lạnh", "Chảy máu nướu khi đánh răng", "Đã hơn 6 tháng chưa cạo vôi"], stages: ["Khám tổng quát", "Tư vấn việc cần làm ngay và việc theo dõi", "Điều trị: cạo vôi, trám hoặc chữa tuỷ", "Hướng dẫn vệ sinh răng miệng"], prices: ["Khám và tư vấn", "Cạo vôi, đánh bóng", "Trám răng thẩm mỹ", "Chữa tuỷ"], title: "Điều trị tổng quát", text: "Cạo vôi, trám răng, chữa tuỷ, viêm nướu và chăm sóc răng trẻ em.", image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/general.jpg`, alt: "Bác sĩ đang điều trị răng cho bệnh nhân" } },
  ],
  priceGroups: [
    {
      name: "Tổng quát",
      items: [
        { name: "Khám và tư vấn", price: "Miễn phí", unit: "" },
        { name: "Cạo vôi, đánh bóng", price: "300.000đ", unit: "2 hàm" },
        { name: "Trám răng thẩm mỹ", price: "từ 400.000đ", unit: "răng" },
        { name: "Chữa tuỷ", price: "từ 900.000đ", unit: "răng" },
      ],
    },
    {
      name: "Nhổ răng và tiểu phẫu",
      items: [
        { name: "Nhổ răng khôn mọc thẳng", price: "từ 1.000.000đ", unit: "răng" },
        { name: "Nhổ răng khôn mọc lệch, ngầm", price: "từ 2.500.000đ", unit: "răng" },
      ],
    },
    {
      name: "Phục hình và chỉnh nha",
      items: [
        { name: "Mão răng sứ", price: "từ 3.000.000đ", unit: "răng" },
        { name: "Implant (trụ và mão)", price: "từ 15.000.000đ", unit: "răng" },
        { name: "Niềng răng mắc cài", price: "từ 30.000.000đ", unit: "liệu trình" },
        { name: "Niềng khay trong suốt", price: "từ 60.000.000đ", unit: "liệu trình" },
      ],
    },
  ],
  steps: [
    { title: "Đặt lịch", text: "Gửi biểu mẫu hoặc gọi điện, chọn buổi bạn rảnh." },
    { title: "Khám và chụp phim", text: "Bác sĩ kiểm tra và giải thích tình trạng răng của bạn." },
    { title: "Nhận kế hoạch", text: "Các phương án, thời gian và chi phí từng hạng mục." },
    { title: "Điều trị, tái khám", text: "Làm theo phương án bạn chọn và hẹn lịch kiểm tra lại." },
  ],
  faq: [
    { question: "Nhổ răng khôn có đau không?", answer: "Bác sĩ gây tê trước khi nhổ. Sau khi hết tê có thể đau và sưng vài ngày, mức độ tuỳ từng người và vị trí răng. Bạn sẽ được kê thuốc và hướng dẫn chăm sóc." },
    { question: "Niềng răng mất bao lâu?", answer: "Thường từ 12 đến 30 tháng, tuỳ tình trạng răng. Thời gian dự kiến của bạn có sau khi khám và chụp phim." },
    { question: "Bao lâu nên cạo vôi răng một lần?", answer: "Thông thường 6 tháng một lần. Bác sĩ có thể hẹn dày hơn nếu bạn đang viêm nướu." },
    { question: "Tôi cần mang gì khi đến khám?", answer: "Phim chụp hoặc hồ sơ cũ nếu có, và danh sách thuốc đang dùng. Hãy báo trước nếu bạn mang thai, có bệnh tim mạch, tiểu đường hoặc dị ứng thuốc." },
  ],
};

export const telHref = `tel:${clinic.phone.replace(/\s/g, "")}`;
