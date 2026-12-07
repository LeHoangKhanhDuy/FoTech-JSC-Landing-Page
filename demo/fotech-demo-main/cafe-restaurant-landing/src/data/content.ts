// Toàn bộ nội dung trang. Đổi cho từng quán tại đây.
// TÊN, ĐỊA CHỈ, GIỜ MỞ CỬA, MÓN và GIÁ đều là DỮ LIỆU MẪU.
export const shop = {
  name: "Hiên Nhà",
  kind: "Cà phê và bếp nhỏ",
  phone: "0900 000 000",
  address: "12 Đường Mẫu, Quận 3, TP. Hồ Chí Minh",
  open: "07:00",
  close: "22:00",
  lastBooking: "21:00",
  maxGuests: 20,
  menu: [
    {
      name: "Đồ uống",
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/coffee.jpg`, alt: "Tách cà phê đen trên bàn gỗ", position: "50% 50%" },
      items: [
        { name: "Cà phê phin", note: "Hạt rang vừa, pha chậm tại bàn", price: 45_000 },
        { name: "Bạc xỉu", note: "Nhiều sữa, một ít cà phê, đá viên lớn", price: 49_000 },
        { name: "Pha phin giấy", note: "Chọn hạt theo ngày, vị trong và thơm", price: 75_000 },
        { name: "Trà sen vàng", note: "Trà ướp sen, hạt sen mềm", price: 65_000 },
      ],
    },
    {
      name: "Món ăn",
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/food.jpg`, alt: "Đĩa rau củ nướng bày trên bàn gỗ tối", position: "65% 50%" },
      items: [
        { name: "Rau củ nướng", note: "Cà rốt, củ dền, phô mai tươi", price: 125_000 },
        { name: "Mì Ý sốt cà chua", note: "Sốt nấu chậm, húng tây", price: 145_000 },
        { name: "Gà áp chảo sả chanh", note: "Dùng kèm cơm nóng và dưa góp", price: 155_000 },
        { name: "Bánh mì nướng cá hồi", note: "Trứng khuấy mềm, thì là", price: 135_000 },
      ],
    },
    {
      name: "Tráng miệng",
      image: { src: `${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/cake.jpg`, alt: "Rưới sốt lên bánh trên đĩa trắng, dâu tây bên cạnh", position: "68% 50%" },
      items: [
        { name: "Bánh bông lan sốt caramel", note: "Rưới sốt ngay khi mang ra", price: 85_000 },
        { name: "Tiramisu", note: "Cà phê đậm, kem mascarpone", price: 79_000 },
        { name: "Bánh sô cô la", note: "Sô cô la đen, ít ngọt", price: 75_000 },
        { name: "Phô mai chanh dây", note: "Chua nhẹ, đế bánh giòn", price: 75_000 },
      ],
    },
  ],
};

export const telHref = `tel:${shop.phone.replace(/\s/g, "")}`;
export const money = (value: number) => `${value.toLocaleString("vi-VN")}đ`;
