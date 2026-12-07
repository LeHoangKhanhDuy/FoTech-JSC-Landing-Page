# Mẫu: Landing page nhà xe khách

Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui, font Be Vietnam Pro.

## Chạy demo

    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # bản production

## Đổi cho từng nhà xe

- Tên, tổng đài, văn phòng, tuyến, giờ chạy, giá vé, loại xe, hỏi đáp: `src/data/content.ts`
- Màu: `:root` đầu `src/app/globals.css`
- Ảnh: thay file trong `public/images/`, giữ nguyên tên
- Favicon: `src/app/icon.svg`

## Trước khi chạy chính thức

- Mọi tên, địa chỉ, tuyến, giá, chính sách hiện là **dữ liệu mẫu**.
- Form đặt vé **chưa gửi đi đâu**, không giữ chỗ, không thanh toán, xem `src/components/Booking.tsx` và `ContactForm.tsx`.
- Ảnh chỉ minh hoạ. Ảnh địa danh là CC BY (giữ dòng ghi nguồn ở chân trang, khai trong `credits`), ảnh xe là CC0 / public domain.

## Ảnh demo

Ảnh chụp giao diện trong `demo/`: `desktop.jpg`, `mobile.jpg` (màn hình đầu) và `desktop-full.jpg`, `mobile-full.jpg` (cả trang). Sửa giao diện xong nhớ chụp lại.

## Các trang

- `/` trang chủ (banner slider, tìm chuyến)
- `/gioi-thieu`
- `/tuyen-xe` và `/tuyen-xe/<slug>`
- `/loai-xe`
- `/lien-he`
- Trang 404
