// Toàn bộ nội dung trang. Đổi cho từng spa tại đây.
// TÊN, ĐỊA CHỈ, GIỜ MỞ CỬA, LIỆU TRÌNH và GIÁ đều là DỮ LIỆU MẪU.
// Không ghi công dụng chữa bệnh khi chưa có giấy phép: quảng cáo spa bị quản lý chặt.
export const spa = {
  name: "Mộc An Spa",
  phone: "0900 000 000",
  address: "28 Đường Mẫu, Quận 3, TP. Hồ Chí Minh",
  open: "09:00",
  close: "21:00",
  treatments: [
    {
      name: "Massage toàn thân",
      text: "Dầu ấm, lực tay vừa theo ý bạn, tập trung vùng lưng và chân.",
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/body.jpg`, alt: "Khách nằm sấp được massage vai bên ánh nến" },
      options: [{ minutes: 60, price: 450_000 }, { minutes: 90, price: 620_000 }],
    },
    {
      name: "Chăm sóc da mặt",
      text: "Làm sạch, xông hơi, đắp mặt nạ và massage mặt.",
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/face.jpg`, alt: "Khách nhắm mắt được massage vùng thái dương" },
      options: [{ minutes: 60, price: 500_000 }, { minutes: 90, price: 690_000 }],
    },
    {
      name: "Đá nóng",
      text: "Đá bazan làm ấm đặt dọc lưng, kết hợp xoa bóp chậm.",
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/stones.jpg`, alt: "Những viên đá xếp chồng lên nhau" },
      options: [{ minutes: 75, price: 590_000 }, { minutes: 105, price: 780_000 }],
    },
    {
      name: "Xông hương thư giãn",
      text: "Chọn mùi tinh dầu bạn thích, massage đầu, cổ và vai.",
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/oil.jpg`, alt: "Lọ tinh dầu cạnh hoa trắng" },
      options: [{ minutes: 45, price: 320_000 }, { minutes: 60, price: 400_000 }],
    },
  ],
};

export const telHref = `tel:${spa.phone.replace(/\s/g, "")}`;
export const money = (value: number) => `${value.toLocaleString("vi-VN")}đ`;

/** Giờ nhận khách muộn nhất để liệu trình xong trước giờ đóng cửa: 21:00 trừ 90 phút = "19:30". */
export const lastStart = (minutes: number) => {
  const [h, m] = spa.close.split(":").map(Number);
  const total = h * 60 + m - minutes;
  return [Math.floor(total / 60), total % 60].map((n) => String(n).padStart(2, "0")).join(":");
};
