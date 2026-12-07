"use client";

import { useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { clinic } from "@/data/content";

const select = "h-11 w-full rounded-lg border border-input bg-background px-2.5 text-base";

export default function BookingForm() {
  const [note, setNote] = useState("");

  // ponytail: form demo, chưa gửi đi đâu. Khi chạy thật: gọi Server Action hoặc API tại đây.
  // Dữ liệu sức khoẻ là thông tin nhạy cảm: nơi nhận phải dùng HTTPS, giới hạn người xem và có xin đồng ý.
  const submit: NonNullable<ComponentProps<"form">["onSubmit"]> = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setNote("Bản demo: thông tin hợp lệ nhưng chưa được gửi đi.");
  };

  return (
    <form className="grid gap-4 rounded-2xl bg-background p-6 text-foreground sm:grid-cols-2 md:p-8" onSubmit={submit}>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="name">Họ tên</Label>
        <Input id="name" name="name" className="h-11" required autoComplete="name" />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input id="phone" name="phone" type="tel" className="h-11" required pattern="[0-9+ .]{9,15}" autoComplete="tel" />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="service">Dịch vụ</Label>
        <select id="service" name="service" className={select}>
          <option>Chưa rõ, cần bác sĩ tư vấn</option>
          {clinic.services.map(({ title }) => (
            <option key={title}>{title}</option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="date">Ngày muốn khám</Label>
        {/* đặt min lúc người dùng chạm vào, vì trang được dựng sẵn từ lúc build */}
        <Input id="date" name="date" type="date" className="h-11" required onFocus={(e) => (e.currentTarget.min = new Date().toLocaleDateString("en-CA"))} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="time">Buổi</Label>
        <select id="time" name="time" className={select}>
          <option>Sáng</option>
          <option>Chiều</option>
          <option>Tối</option>
        </select>
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="message">Tình trạng răng (không bắt buộc)</Label>
        <Textarea id="message" name="message" className="min-h-24" />
      </div>
      <Button type="submit" className="h-12 bg-cta text-base text-white hover:bg-cta/90 sm:col-span-2">Gửi lịch hẹn</Button>
      <p className="empty:hidden sm:col-span-2" role="status">{note}</p>
    </form>
  );
}
