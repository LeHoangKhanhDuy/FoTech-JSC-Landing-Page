# FoTech Solutions: Landing page công ty công nghệ (Next.js + TypeScript + Tailwind CSS + shadcn/ui)

Tạo bằng `create-next-app` (App Router, `src/`, ESLint).

## Chạy demo

    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # bản production

## Cấu trúc

    src/app/          layout (header, footer, SEO), mỗi thư mục là một trang, globals.css (màu)
    src/components/   mỗi phần của trang một file (ui/: component shadcn)
    src/data/         content.ts: toàn bộ nội dung
    src/types.ts      kiểu dữ liệu nội dung

## Đổi cho từng khách

- Tên công ty, nội dung, liên hệ: `src/data/content.ts`
- Màu thương hiệu: `:root` đầu `src/app/globals.css` (font: Google Sans, khai báo ở `layout.tsx`)
- Tiêu đề tab, mô tả SEO: `src/app/layout.tsx`
- Favicon: `src/app/icon.svg`

## Trước khi chạy chính thức

- Số liệu và đánh giá khách hàng là **dữ liệu mẫu**, phải thay bằng dữ liệu thật.
- Form liên hệ **chưa gửi đi đâu**, xem `src/components/ContactForm.tsx`.

## Ảnh

Ảnh trong `public/images/` lấy từ [Unsplash](https://unsplash.com/license), dùng minh hoạ. Khi làm cho khách, thay bằng ảnh thật của công ty (giữ nguyên tên file là xong).

## Ảnh demo

Ảnh chụp giao diện trong `demo/`: `desktop.jpg`, `mobile.jpg` (màn hình đầu) và `desktop-full.jpg`, `mobile-full.jpg` (cả trang). Sửa giao diện xong nhớ chụp lại.

## Các trang

- `/` trang chủ
- `/gioi-thieu`
- `/dich-vu` và `/dich-vu/<slug>` (khai báo trong `content.ts`)
- `/quy-trinh`
- `/lien-he`
- Trang 404
