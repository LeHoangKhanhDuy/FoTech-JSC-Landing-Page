"use client";

import { useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const [note, setNote] = useState("");

  // ponytail: form demo, chưa gửi đi đâu. Khi chạy thật: gọi Server Action hoặc API tại đây.
  const submit: NonNullable<ComponentProps<"form">["onSubmit"]> = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setNote("Bản demo: thông tin hợp lệ nhưng chưa được gửi đi.");
  };

  return (
    <form className="grid gap-4 rounded-md bg-background p-6 text-foreground md:p-8" onSubmit={submit}>
      <div className="grid gap-2">
        <Label htmlFor="name">Họ tên</Label>
        <Input id="name" name="name" className="h-11" required autoComplete="name" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone">Số điện thoại</Label>
        <Input id="phone" name="phone" type="tel" className="h-11" required pattern="[0-9+ .]{9,15}" autoComplete="tel" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" className="h-11" autoComplete="email" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Nội dung</Label>
        <Textarea id="message" name="message" className="min-h-28" required />
      </div>
      <Button type="submit" size="xl">Gửi yêu cầu</Button>
      <p className="empty:hidden" role="status">{note}</p>
    </form>
  );
}
