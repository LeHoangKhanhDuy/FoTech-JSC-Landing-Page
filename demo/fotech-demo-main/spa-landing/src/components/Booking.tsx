"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lastStart, money, spa, telHref } from "@/data/content";
import { cn } from "@/lib/utils";

const field = "h-12 w-full rounded-full border border-input bg-card px-4 text-base";

/** Danh sách liệu trình và form đặt lịch: dùng chung lựa chọn. */
export default function Booking() {
  const [treatment, setTreatment] = useState(0);
  const [option, setOption] = useState(0);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const { name, options } = spa.treatments[treatment];
  const { minutes, price } = options[option];

  const choose = (t: number, o: number) => {
    setTreatment(t);
    setOption(o);
    setNote("");
    document.getElementById("booking")?.scrollIntoView();
  };

  // ponytail: form demo, chưa gửi đi đâu và không kiểm tra lịch trống.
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
    <>
      <section id="treatments" className="section-y">
        <div className="wrap">
          <h2 className="text-center">Liệu trình</h2>
          <p className="mt-3 text-center text-muted-foreground">Chọn thời lượng để đặt lịch.</p>
          <ul className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {spa.treatments.map((item, t) => (
              <li key={item.name} className="flex flex-col">
                <Image src={item.image.src} alt={item.image.alt} width={960} height={640} sizes="(min-width: 768px) 540px, 100vw" className="aspect-3/2 w-full rounded-[2rem] object-cover" />
                <h3 className="mt-6">{item.name}</h3>
                <p className="mt-2 mb-5 text-muted-foreground">{item.text}</p>
                <div className="mt-auto flex flex-wrap gap-3">
                  {item.options.map((o, i) => (
                    <button
                      key={o.minutes}
                      type="button"
                      className={cn("cursor-pointer rounded-full border border-input px-5 py-2.5 transition-colors hover:border-primary hover:bg-secondary", t === treatment && i === option && "border-primary bg-secondary")}
                      aria-pressed={t === treatment && i === option}
                      onClick={() => choose(t, i)}
                    >
                      {o.minutes} phút <span className="ml-2 font-bold text-primary">{money(o.price)}</span>
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="booking" className="section-y bg-secondary">
        <div className="wrap grid items-center gap-12 md:grid-cols-[1fr_1.3fr]">
          <div className="max-md:text-center">
            <h2>Đặt lịch</h2>
            <p className="mt-4 text-muted-foreground">Spa gọi lại để xác nhận giờ và phòng.</p>
            <a className="mt-3 inline-block font-heading text-3xl text-primary underline underline-offset-8" href={telHref}>{spa.phone}</a>
            <Image src={`${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/orchid.jpg`} alt="Cành lan trắng" width={960} height={640} sizes="(min-width: 768px) 420px, 100vw" className="mt-10 aspect-4/3 w-full rounded-[2rem] object-cover max-md:hidden" />
          </div>

          <form className="grid grid-cols-2 gap-4 rounded-[2rem] bg-card p-6 md:p-10" onSubmit={submit} onChange={() => setError("")}>
            <div className="col-span-2 grid gap-2">
              <Label htmlFor="treatment">Liệu trình</Label>
              <select id="treatment" name="treatment" className={field} value={treatment} onChange={(e) => choose(Number(e.target.value), 0)}>
                {spa.treatments.map((item, t) => <option key={item.name} value={t}>{item.name}</option>)}
              </select>
            </div>
            <div className="col-span-2 grid gap-2">
              <Label htmlFor="duration">Thời lượng</Label>
              <select id="duration" name="duration" className={field} value={option} onChange={(e) => setOption(Number(e.target.value))}>
                {options.map((o, i) => <option key={o.minutes} value={i}>{o.minutes} phút, {money(o.price)}</option>)}
              </select>
            </div>
            <div className="col-span-2 grid gap-2 sm:col-span-1">
              <Label htmlFor="date">Ngày</Label>
              {/* đặt min lúc người dùng chạm vào, vì trang được dựng sẵn từ lúc build */}
              <Input id="date" name="date" type="date" className={field} required onFocus={(e) => (e.currentTarget.min = new Date().toLocaleDateString("en-CA"))} />
            </div>
            <div className="col-span-2 grid gap-2 sm:col-span-1">
              <Label htmlFor="time">Giờ ({spa.open} – {lastStart(minutes)})</Label>
              <Input id="time" name="time" type="time" className={field} required min={spa.open} max={lastStart(minutes)} />
            </div>
            <div className="col-span-2 grid gap-2 sm:col-span-1">
              <Label htmlFor="name">Họ tên</Label>
              <Input id="name" name="name" className={field} required pattern=".*\S.*" title="Nhập họ tên" autoComplete="name" />
            </div>
            <div className="col-span-2 grid gap-2 sm:col-span-1">
              <Label htmlFor="phone">Số điện thoại</Label>
              <Input id="phone" name="phone" type="tel" className={field} required pattern="(0|\+84)([ .]?[0-9]){9,10}" title="Số bắt đầu bằng 0 hoặc +84, ví dụ 0900 000 000" autoComplete="tel" />
            </div>
            <div className="col-span-2 grid gap-2">
              <Label htmlFor="message">Ghi chú (không bắt buộc)</Label>
              <Input id="message" name="message" className={field} />
            </div>
            <p className="col-span-2 mt-2 flex flex-wrap items-baseline justify-between gap-2 border-t pt-4">
              <span>{name}, {minutes} phút</span>
              <output className="font-heading text-3xl text-primary">{money(price)}</output>
            </p>
            <p className="col-span-2 font-semibold text-destructive empty:hidden" role="alert">{error}</p>
            <Button type="submit" className="col-span-2 h-13 text-base">Gửi yêu cầu đặt lịch</Button>
            <p className="col-span-2 empty:hidden" role="status">{note}</p>
          </form>
        </div>
      </section>
    </>
  );
}
