import type { Company } from "@/types";

// Toàn bộ nội dung trang. Đổi cho từng nhà xe tại đây.
// TÊN, ĐỊA CHỈ, TUYẾN, GIỜ CHẠY, GIÁ VÉ và CHÍNH SÁCH đều là DỮ LIỆU MẪU.
export const company: Company = {
  name: "Nhà xe An Phát",
  phone: "1900 0000",
  offices: [
    { name: "Văn phòng TP. Hồ Chí Minh", address: "123 Đường Mẫu, Quận 5" },
    { name: "Văn phòng Đà Lạt", address: "45 Đường Mẫu, Phường 3" },
    { name: "Văn phòng Nha Trang", address: "67 Đường Mẫu, Phường Phước Tiến" },
  ],
  hours: [
    { days: "Tổng đài đặt vé", time: "24/7" },
    { days: "Phòng vé", time: "6:00 – 22:00 hằng ngày" },
  ],
  slides: [
    {
      title: "Đặt vé xe khách trực tuyến",
      text: "Xem giờ chạy và giá vé trước. Nhà xe gọi lại xác nhận chỗ và điểm đón.",
      cta: { label: "Tìm chuyến", href: "/#booking" },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/coach.jpg`, alt: "Xe khách đường dài" },
    },
    {
      title: "Chuyến đêm, ngủ một giấc là tới",
      text: "Giường nằm và giường phòng cho các tuyến đi Đà Lạt, Nha Trang, Buôn Ma Thuột.",
      cta: { label: "Xem loại xe", href: "/loai-xe" },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/sleeper.jpg`, alt: "Lối đi giữa hai dãy giường tầng trên xe" },
    },
    {
      title: "Đà Lạt, Nha Trang, Tây Nguyên, miền Tây",
      text: "Xem giờ xuất bến, thời gian đi và giá vé từng tuyến.",
      cta: { label: "Xem tuyến xe", href: "/tuyen-xe" },
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/dalat.jpg`, alt: "Thành phố Đà Lạt dưới trời xanh" },
    },
  ],
  fleet: [
    { title: "Limousine giường phòng", text: "22 phòng riêng có rèm che, cổng sạc và đèn đọc sách.", image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/coach.jpg`, alt: "Xe khách đường dài" } },
    { title: "Giường nằm", text: "40 giường hai tầng, có chăn và nước uống, hợp chuyến đêm.", image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/sleeper.jpg`, alt: "Lối đi giữa hai dãy giường tầng trên xe" } },
    { title: "Ghế ngồi", text: "29 ghế ngả, máy lạnh, cho các chặng ngắn trong ngày.", image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/seats.jpg`, alt: "Hàng ghế bọc nỉ trên xe khách" } },
  ],
  routes: [
    { slug: "tp-ho-chi-minh-da-lat", description: "Tuyến lên phố núi, có chuyến đêm để bạn đến nơi vào sáng sớm.", from: "TP. Hồ Chí Minh", to: "Đà Lạt", minutes: 420, image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/dalat.jpg`, alt: "Thành phố Đà Lạt dưới trời xanh" }, times: ["07:00", "13:00", "22:00", "23:30"], price: 300_000, vehicle: "Limousine giường phòng" },
    { slug: "tp-ho-chi-minh-nha-trang", description: "Tuyến ra biển, chạy cả ban ngày và ban đêm.", from: "TP. Hồ Chí Minh", to: "Nha Trang", minutes: 480, image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/nhatrang.jpg`, alt: "Bãi biển Nha Trang" }, times: ["08:00", "21:00", "22:30"], price: 280_000, vehicle: "Giường nằm" },
    { slug: "tp-ho-chi-minh-buon-ma-thuot", description: "Tuyến lên Tây Nguyên với một chuyến sáng và một chuyến đêm.", from: "TP. Hồ Chí Minh", to: "Buôn Ma Thuột", minutes: 480, image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/bmt.jpg`, alt: "Thác nước ở Tây Nguyên" }, times: ["09:00", "21:30"], price: 250_000, vehicle: "Giường nằm" },
    { slug: "tp-ho-chi-minh-can-tho", description: "Chặng ngắn về miền Tây, nhiều chuyến trong ngày.", from: "TP. Hồ Chí Minh", to: "Cần Thơ", minutes: 210, image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/cantho.jpg`, alt: "Ghe hàng ở chợ nổi miền Tây" }, times: ["06:00", "09:00", "12:00", "15:00", "18:00"], price: 165_000, vehicle: "Ghế ngồi" },
  ],
  steps: [
    { title: "Gửi yêu cầu", text: "Điền biểu mẫu hoặc gọi tổng đài: tuyến, ngày, giờ, số vé." },
    { title: "Xác nhận chỗ", text: "Nhà xe gọi lại, báo vị trí ghế hoặc giường và tổng tiền." },
    { title: "Thanh toán", text: "Chuyển khoản trước hoặc trả tại phòng vé." },
    { title: "Lên xe", text: "Có mặt trước giờ chạy 30 phút, đọc số điện thoại đã đặt vé." },
  ],
  // ảnh CC BY: bắt buộc ghi tên tác giả. Thay ảnh nào thì xoá dòng tương ứng.
  credits: [
    { label: "Đà Lạt", author: "tuey", href: "https://www.flickr.com/photos/21168473@N00/55061286" },
    { label: "Nha Trang", author: "tuey", href: "https://www.flickr.com/photos/21168473@N00/55103964" },
    { label: "Chợ nổi", author: "Richard Allaway", href: "https://www.flickr.com/photos/16287002@N00/12064925653" },
    { label: "Thác nước", author: "tati01691", href: "https://www.flickr.com/photos/126011099@N05/14809637817" },
  ],
  faq: [
    { question: "Tôi được mang bao nhiêu hành lý?", answer: "Mỗi vé được 20 kg hành lý để dưới khoang và một túi nhỏ mang theo người. Hàng cồng kềnh vui lòng báo trước." },
    { question: "Đổi hoặc huỷ vé thế nào?", answer: "Gọi tổng đài trước giờ chạy ít nhất 24 giờ để đổi chuyến hoặc huỷ. Phí huỷ được báo khi bạn gọi. Ngày lễ, Tết có thể áp dụng quy định riêng." },
    { question: "Nhà xe có đón trả tận nơi không?", answer: "Có xe trung chuyển trong khu vực trung tâm. Hãy ghi địa chỉ cần đón vào ô ghi chú để nhà xe xác nhận." },
    { question: "Trẻ em có cần mua vé không?", answer: "Trẻ dưới 5 tuổi ngồi hoặc nằm cùng người lớn không cần vé. Từ 5 tuổi trở lên mua vé như người lớn." },
  ],
};

export const telHref = `tel:${company.phone.replace(/\s/g, "")}`;

// Kiểm tra ô nhập của các form (thuộc tính pattern của HTML)
export const namePattern = ".*\\S.*"; // không chỉ gõ khoảng trắng
export const phonePattern = "(0|\\+84)([ .]?[0-9]){9,10}"; // 0900 000 000, +84 900 000 000

export const money = (value: number) => `${value.toLocaleString("vi-VN")}đ`;

// Mỗi tuyến bán cả hai chiều, cùng giờ và giá.
export const trips = company.routes.flatMap(({ from, to, times, price, vehicle, minutes }) => [
  { from, to, times, price, vehicle, minutes },
  { from: to, to: from, times, price, vehicle, minutes },
]);

export const duration = (minutes: number) => `${Math.floor(minutes / 60)} giờ${minutes % 60 ? ` ${minutes % 60} phút` : ""}`;

/** Giờ đến dự kiến, "23:30" + 420 phút = "06:30". */
export const arrival = (time: string, minutes: number) => {
  const [h, m] = time.split(":").map(Number);
  const total = (h * 60 + m + minutes) % 1440;
  return [Math.floor(total / 60), total % 60].map((n) => String(n).padStart(2, "0")).join(":");
};
