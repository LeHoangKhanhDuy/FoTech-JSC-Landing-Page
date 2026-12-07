"use client";

import { useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { shop } from "@/data/content";

// ô nhập chỉ có đường kẻ dưới
const field = "h-11 border-0 border-b border-input bg-transparent px-0 text-base focus-visible:border-primary focus-visible:ring-0 dark:bg-transparent";

export default function ReservationForm() {
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  // ponytail: form demo, chưa gửi đi đâu và không kiểm tra còn bàn.
  // Khi chạy thật: gọi Server Action/API tại đây và kiểm tra lại dữ liệu ở máy chủ.
  const submit: NonNullable<ComponentProps<"form">["onSubmit"]> = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setNote("");
    if (new Date(`${data.get("date")}T${data.get("time")}`) < new Date()) {
      setError("Giờ này đã qua. Hãy chọn ngày hoặc giờ khác.");
      return;
    }
    e.currentTarget.reset();
    setError("");
    setNote("Bản demo: thông tin hợp lệ nhưng chưa được gửi đi.");
  };

  return (
    <form className="grid grid-cols-2 gap-4" onSubmit={submit} onChange={() => setError("")}>
      <div className="col-span-2 grid gap-1.5 sm:col-span-1">
        <Label htmlFor="date">Ngày</Label>
        {/* đặt min lúc người dùng chạm vào, vì trang được dựng sẵn từ lúc build */}
        <Input id="date" name="date" type="date" className={field} required onFocus={(e) => (e.currentTarget.min = new Date().toLocaleDateString("en-CA"))} />
      </div>
      <div className="col-span-2 grid gap-1.5 sm:col-span-1">
        <Label htmlFor="time">Giờ ({shop.open} – {shop.lastBooking})</Label>
        <Input id="time" name="time" type="time" className={field} required min={shop.open} max={shop.lastBooking} />
      </div>
      <div className="col-span-2 grid gap-1.5">
        <Label htmlFor="guests">Số khách</Label>
        <Input id="guests" name="guests" type="number" className={field} required min={1} max={shop.maxGuests} defaultValue={2} />
      </div>
      <div className="col-span-2 grid gap-1.5 sm:col-span-1">
        <Label htmlFor="name">Họ tên</Label>
        <Input id="name" name="name" className={field} required pattern=".*\S.*" title="Nhập họ tên" autoComplete="name" />
      </div>
      <div className="col-span-2 grid gap-1.5 sm:col-span-1">
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input id="phone" name="phone" type="tel" className={field} required pattern="(0|\+84)([ .]?[0-9]){9,10}" title="Số bắt đầu bằng 0 hoặc +84, ví dụ 0900 000 000" autoComplete="tel" />
      </div>
      <div className="col-span-2 grid gap-1.5">
        <Label htmlFor="message">Ghi chú (không bắt buộc)</Label>
        <Input id="message" name="message" className={field} />
      </div>
      <p className="col-span-2 font-semibold text-destructive empty:hidden" role="alert">{error}</p>
      <Button type="submit" className="col-span-2 mt-4 h-13 text-base">Gửi yêu cầu đặt bàn</Button>
      <p className="col-span-2 empty:hidden" role="status">{note}</p>
    </form>
  );
}
