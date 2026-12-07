"use client";

import { useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { namePattern, phonePattern } from "@/data/content";

export default function ContactForm() {
  const [note, setNote] = useState("");

  // ponytail: form demo, chưa gửi đi đâu. Khi chạy thật: gọi Server Action hoặc API tại đây.
  const submit: NonNullable<ComponentProps<"form">["onSubmit"]> = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setNote("Bản demo: thông tin hợp lệ nhưng chưa được gửi đi.");
  };

  return (
    <form className="grid gap-4 rounded-xl border p-6" onSubmit={submit}>
      <div className="grid gap-1.5">
        <Label htmlFor="name">Họ tên</Label>
        <Input id="name" name="name" className="h-12" required pattern={namePattern} title="Nhập họ tên" autoComplete="name" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input id="phone" name="phone" type="tel" className="h-12" required pattern={phonePattern} title="Số bắt đầu bằng 0 hoặc +84, ví dụ 0900 000 000" autoComplete="tel" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="message">Nội dung</Label>
        <Textarea id="message" name="message" className="min-h-28" required />
      </div>
      <Button type="submit" className="h-12 text-base font-bold">Gửi liên hệ</Button>
      <p className="empty:hidden" role="status">{note}</p>
    </form>
  );
}
