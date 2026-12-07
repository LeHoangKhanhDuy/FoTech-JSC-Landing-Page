# Mẫu: Landing page phòng khám răng hàm mặt

Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui, font Google Sans.

## Chạy demo

    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # bản production

## Đổi cho từng phòng khám

- Tên, địa chỉ, giờ mở cửa, dịch vụ, bảng giá, hỏi đáp: `src/data/content.ts`
- Màu: `:root` đầu `src/app/globals.css`
- Ảnh: thay file trong `public/images/`, giữ nguyên tên
- Favicon: `src/app/icon.svg`

## Trước khi chạy chính thức

- Mọi tên, địa chỉ, giá hiện là **dữ liệu mẫu**.
- Nội dung y tế (dịch vụ, hỏi đáp) cần bác sĩ phụ trách duyệt. Kiểm tra quy định về quảng cáo khám chữa bệnh (nội dung quảng cáo, giấy phép hoạt động).
- Form đặt lịch **chưa gửi đi đâu**, xem `src/components/BookingForm.tsx`.
- Ảnh từ [Unsplash](https://unsplash.com/license), chỉ minh hoạ, không phải bác sĩ hay phòng khám thật.

## Ảnh demo

Ảnh chụp giao diện trong `demo/`: `desktop.jpg`, `mobile.jpg` (màn hình đầu) và `desktop-full.jpg`, `mobile-full.jpg` (cả trang). Sửa giao diện xong nhớ chụp lại.

## Các trang

- `/` trang chủ
- `/gioi-thieu`
- `/dich-vu` và `/dich-vu/<slug>` (khai báo trong `content.ts`)
- `/bang-gia`
- `/dat-lich`
- Trang 404

Tên trong `prices` của mỗi dịch vụ phải trùng tên dòng trong bảng giá.
