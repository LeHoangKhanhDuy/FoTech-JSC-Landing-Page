import { Boxes, CreditCard, ReceiptText, ScanBarcode, Tags, UsersRound } from "lucide-react";

export const features = [
  {
    icon: ReceiptText,
    title: "Mở nhiều hóa đơn",
    detail: "Mỗi khách có một tab riêng. Khi khách cần chọn thêm hàng, bạn có thể chuyển sang đơn tiếp theo. FoSales tự lưu nháp trên trình duyệt.",
  },
  {
    icon: ScanBarcode,
    title: "Tìm và quét sản phẩm",
    detail: "Gõ tên có dấu hoặc không dấu, nhập mã SKU hoặc quét mã vạch rồi nhấn Enter để thêm sản phẩm vào hóa đơn.",
  },
  {
    icon: Boxes,
    title: "Kiểm tra tồn kho",
    detail: "Lọc theo danh mục, sắp xếp và chuyển giữa dạng lưới hoặc danh sách. Cảnh báo tồn kho giúp bạn kiểm tra hàng ngay khi bán.",
  },
  {
    icon: UsersRound,
    title: "Chọn khách thành viên",
    detail: "Gắn khách hàng thành viên vào đúng hóa đơn và ghi chú yêu cầu riêng ngay tại quầy.",
  },
  {
    icon: Tags,
    title: "Áp dụng giảm giá",
    detail: "Nhập số tiền giảm trực tiếp bằng đồng hoặc giảm theo phần trăm. Kiểm tra số tiền còn phải thu trước khi thanh toán.",
  },
  {
    icon: CreditCard,
    title: "Nhận thanh toán",
    detail: "Nhận tiền mặt, chuyển khoản qua QR, thẻ hoặc ví điện tử. Khi thu tiền mặt, FoSales gợi ý mệnh giá và tính tiền thừa.",
  },
];

export const workflow = [
  { title: "Mở hóa đơn", detail: "Thao tác nhanh Nhấn F4 để tạo đơn mới.", label: "Hóa đơn 1", value: "Quầy 01" },
  { title: "Thêm sản phẩm", detail: "Quét lần lượt ba món khách chọn.", label: "3 sản phẩm", value: "120.000đ" },
  { title: "Giảm giá", detail: "Chọn khách Minh Anh và nhập coupon giảm giá.", label: "Thành viên", value: "−10.000đ" },
  { title: "Trả tiền thừa", detail: "Nhấn F9, chọn tiền mặt và nhập 200.000đ.", label: "Trả lại khách", value: "90.000đ" },
];

export const shortcuts = [
  ["F2", "Tìm sản phẩm"],
  ["F4", "Tạo hóa đơn mới"],
  ["F9", "Thanh toán"],
  ["Ctrl K", "Tìm kiếm chung"],
];

const questions = [
  ["Khách quay lại lấy thêm hàng thì xử lý thế nào?", "Giữ tab hóa đơn của khách đang mở và nhấn F4 để phục vụ người tiếp theo. Khi khách quay lại, chọn đúng tab để thêm hàng và thanh toán."],
  ["Hóa đơn nháp được lưu ở đâu?", "FoSales tự lưu bản nháp trong bộ nhớ cục bộ (localStorage) của trình duyệt. Hãy dùng cùng thiết bị và trình duyệt để tiếp tục đơn. Xóa dữ liệu trang có thể làm mất bản nháp."],
  ["Không có máy quét mã vạch thì bán hàng được không?", "Có. Nhấn F2 để tìm theo tên hoặc mã SKU, hoặc chọn trực tiếp sản phẩm từ danh mục. Ví dụ, gõ “ca phe” để tìm “Cà phê sữa”."],
  ["FoSales tính tiền thừa như thế nào?", "Khi chọn thanh toán tiền mặt, hãy nhập số tiền khách đưa hoặc chọn mệnh giá gợi ý. FoSales trừ số tiền cần thu để hiển thị số tiền phải trả lại."],
];

export const salesFaq = questions.map(([question, answer], index) => ({
  id: `fosales-${index}`,
  question,
  answer,
}));
