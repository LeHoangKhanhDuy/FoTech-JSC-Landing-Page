import login from "@/assets/fosales/FS1.png";
import products from "@/assets/fosales/FS2.png";
import voucher from "@/assets/fosales/FS3.png";
import invoice from "@/assets/fosales/FS4.png";
import cash from "@/assets/fosales/FS5.png";
import confirm from "@/assets/fosales/FS6.png";
import receipt from "@/assets/fosales/FS7.png";

type Point = [x: number, y: number];
type View = [centerX: number, centerY: number, zoom: number];

interface DemoStep {
  src: string;
  label: string;
  duration: number;
  target?: Point;
  firstTarget?: Point;
  desktop: View;
  mobile: View;
}

export const posSteps: DemoStep[] = [
  {
    src: login, label: "Đăng nhập FoSales", duration: 2.6,
    target: [75.8, 65.8], desktop: [50, 50, 1], mobile: [75.7, 50, 1.6],
  },
  {
    src: products, label: "Thêm hai sản phẩm vào giỏ", duration: 3.8,
    firstTarget: [25.8, 56.5], target: [73.2, 56],
    desktop: [50, 50, 1], mobile: [73.2, 50, 1.3],
  },
  {
    src: voucher, label: "Áp dụng mã GIAM30", duration: 2.5,
    target: [95.6, 74.3], desktop: [66, 62, 1.46], mobile: [84, 62, 1.75],
  },
  {
    src: invoice, label: "Thanh toán 76.300đ", duration: 2.6,
    target: [88, 92.7], desktop: [70, 69, 1.65], mobile: [85, 71, 1.86],
  },
  {
    src: cash, label: "Chọn tiền mặt và nhấn Đủ tiền", duration: 2.6,
    target: [61.2, 71], desktop: [50, 50, 1.08], mobile: [50, 50, 1.08],
  },
  {
    src: confirm, label: "Xác nhận thanh toán", duration: 2.4,
    target: [59.3, 86.6], desktop: [50, 52, 1.12], mobile: [50, 52, 1.12],
  },
  {
    src: receipt, label: "Thanh toán thành công", duration: 3.2,
    desktop: [50, 50, 1.65], mobile: [50, 50, 1.78],
  },
];
