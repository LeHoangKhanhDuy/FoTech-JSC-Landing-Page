# Mẫu: Landing page spa

Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui, font Playfair Display và Mulish.

## Chạy demo

    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # bản production

## Đổi cho từng spa

- Tên, địa chỉ, giờ mở cửa, liệu trình, thời lượng, giá: `src/data/content.ts`
- Màu: `:root` đầu `src/app/globals.css`
- Ảnh: thay file trong `public/images/`, giữ nguyên tên
- Favicon: `src/app/icon.svg`

## Trước khi chạy chính thức

- Mọi tên, địa chỉ, liệu trình, giá hiện là **dữ liệu mẫu**.
- Form đặt lịch **chưa gửi đi đâu**, không giữ chỗ, xem `src/components/Booking.tsx`.
- Quảng cáo dịch vụ chăm sóc sắc đẹp cần đúng quy định: không ghi công dụng chữa bệnh khi chưa có giấy phép.
- Ảnh CC0 (StockSnap, rawpixel, tìm qua Openverse), chỉ minh hoạ, người trong ảnh không phải khách hay nhân viên thật.

## Ảnh demo

Ảnh chụp giao diện trong `demo/`: `desktop.jpg`, `mobile.jpg` (màn hình đầu) và `desktop-full.jpg`, `mobile-full.jpg` (cả trang).
