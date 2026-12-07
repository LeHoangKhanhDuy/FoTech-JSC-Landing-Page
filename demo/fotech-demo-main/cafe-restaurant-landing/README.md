# Mẫu: Landing page quán cà phê, nhà hàng

Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui, font Noto Serif Display và Manrope.

## Chạy demo

    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # bản production

## Đổi cho từng quán

- Tên, địa chỉ, giờ mở cửa, thực đơn, giá: `src/data/content.ts`
- Màu: `:root` đầu `src/app/globals.css`
- Ảnh: thay file trong `public/images/`, giữ nguyên tên
- Favicon: `src/app/icon.svg`

## Trước khi chạy chính thức

- Mọi tên, địa chỉ, món, giá hiện là **dữ liệu mẫu**.
- Form đặt bàn **chưa gửi đi đâu**, không giữ bàn, xem `src/components/ReservationForm.tsx`.
- Ảnh CC0 / public domain (tìm qua Openverse), chỉ minh hoạ.

## Ảnh demo

Ảnh chụp giao diện trong `demo/`: `desktop.jpg`, `mobile.jpg` (màn hình đầu) và `desktop-full.jpg`, `mobile-full.jpg` (cả trang).
