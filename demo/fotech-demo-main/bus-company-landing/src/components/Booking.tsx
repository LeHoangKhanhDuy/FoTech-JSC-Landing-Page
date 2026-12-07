"use client";

import { ArrowLeftRightIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { arrival, company, duration, money, namePattern, phonePattern, trips } from "@/data/content";

const field = "h-12 w-full rounded-lg border border-input bg-background px-3 text-base";
const cities = [...new Set(trips.map((t) => t.from))];

// đặt min lúc người dùng chạm vào, vì trang được dựng sẵn từ lúc build
const setMin = (e: { currentTarget: HTMLInputElement }) => (e.currentTarget.min = new Date().toLocaleDateString("en-CA"));
const scrollToResults = () => document.getElementById("results")?.scrollIntoView();

interface BookingProps {
  /** chỉ số trong `trips` được chọn sẵn */
  initial?: number;
  /** trang riêng của một tuyến: bỏ ô tìm chuyến và các tuyến phổ biến */
  single?: boolean;
}

/** Tìm chuyến, danh sách giờ chạy, hộp đặt vé và các tuyến phổ biến: dùng chung lựa chọn tuyến. */
export default function Booking({ initial = 0, single = false }: BookingProps) {
  const [index, setIndex] = useState(initial);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState("1");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  const trip = trips[index];
  const count = Math.min(10, Math.max(0, Math.floor(Number(seats) || 0)));
  const find = (from: string, to?: string) => {
    const i = trips.findIndex((t) => t.from === from && t.to === to);
    setIndex(i >= 0 ? i : trips.findIndex((t) => t.from === from));
  };
  const choose = (value: string) => {
    setTime(value);
    setSent(false);
    setError("");
    dialog.current?.showModal();
  };

  // ponytail: form demo, chưa gửi đi đâu và không kiểm tra chỗ trống.
  // Khi chạy thật: gọi Server Action/API tại đây, kiểm tra lại dữ liệu và tính tiền ở máy chủ.
  const submit: NonNullable<ComponentProps<"form">["onSubmit"]> = (e) => {
    e.preventDefault();
    // chặn cả ngày đã qua lẫn giờ đã chạy trong hôm nay
    if (new Date(`${date}T${time}`) < new Date()) {
      setError("Chuyến này đã xuất bến. Hãy chọn ngày hoặc giờ khác.");
      return;
    }
    e.currentTarget.reset();
    setSeats("1");
    setSent(true);
  };

  return (
    <>
      {!single && (
        <section id="booking" className="relative z-10 -mt-10">
          <div className="wrap">
          <form
            className="grid gap-3 rounded-2xl border bg-background p-4 shadow-xl md:grid-cols-[1fr_auto_1fr] md:items-end md:p-5 lg:grid-cols-[1fr_auto_1fr_11rem_auto]"
            onSubmit={(e) => {
              e.preventDefault();
              scrollToResults();
            }}
          >
            <div className="grid gap-1.5">
              <Label htmlFor="from">Điểm đi</Label>
              <select id="from" className={field} value={trip.from} onChange={(e) => find(e.target.value, trip.to)}>
                {cities.map((city) => <option key={city}>{city}</option>)}
              </select>
            </div>
            <Button type="button" variant="outline" size="icon-lg" className="size-12 justify-self-center rounded-full text-primary" aria-label="Đổi chiều" onClick={() => find(trip.to, trip.from)}>
              <ArrowLeftRightIcon className="max-md:rotate-90" />
            </Button>
            <div className="grid gap-1.5">
              <Label htmlFor="to">Điểm đến</Label>
              <select id="to" className={field} value={trip.to} onChange={(e) => find(trip.from, e.target.value)}>
                {trips.filter((t) => t.from === trip.from).map(({ to }) => <option key={to}>{to}</option>)}
              </select>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="date">Ngày đi</Label>
              <Input id="date" type="date" className={field} value={date} onFocus={setMin} onChange={(e) => setDate(e.target.value)} />
            </div>
            <Button type="submit" className="h-12 px-6 text-base font-bold md:col-start-3 lg:col-start-auto">Tìm chuyến</Button>
          </form>
          </div>
        </section>
      )}

      <section id="results" className="section-y bg-muted">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2>{trip.from} đi {trip.to}</h2>
            {single && (
              <Button variant="outline" className="h-10 px-4" onClick={() => find(trip.to, trip.from)}>
                <ArrowLeftRightIcon /> Xem chiều ngược lại
              </Button>
            )}
          </div>
          <p className="mt-1 text-muted-foreground">{trip.times.length} chuyến mỗi ngày. Ngày lễ, Tết giá có thể thay đổi.</p>
          <ul className="mt-6 grid gap-3">
            {trip.times.map((value) => {
              const end = arrival(value, trip.minutes);
              return (
                <li key={value} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border bg-background p-4 lg:grid-cols-[1fr_auto_auto] lg:gap-x-8 lg:px-6">
                  {/* hai cột giờ rộng cố định để đường nối của mọi dòng thẳng hàng */}
                  <div className="col-span-2 grid grid-cols-[5.75rem_1fr_5.75rem] items-center gap-x-2 sm:grid-cols-[6.25rem_1fr_6.25rem] sm:gap-x-4 lg:col-span-1">
                    <p>
                      <span className="block text-2xl leading-tight font-bold">{value}</span>
                      <span className="block text-xs text-muted-foreground">{trip.from}</span>
                    </p>
                    {/* trên đường nối: đi mất bao lâu, dưới đường nối: đi bằng xe gì */}
                    <div className="text-center text-xs">
                      <p className="text-muted-foreground">{duration(trip.minutes)}</p>
                      <span className="relative my-2 block h-px bg-input before:absolute before:-top-[3px] before:left-0 before:size-[7px] before:rounded-full before:border before:border-primary before:bg-background after:absolute after:-top-[3px] after:right-0 after:size-[7px] after:rounded-full after:bg-primary" aria-hidden="true" />
                      <p className="font-medium max-sm:hidden">{trip.vehicle}</p>
                    </div>
                    <p className="text-right">
                      <span className="block text-2xl leading-tight font-bold">
                        {end}
                        {/* chuyến dưới 24 giờ: giờ đến nhỏ hơn giờ đi nghĩa là sang ngày hôm sau */}
                        {end < value && <sup className="ml-0.5 text-xs text-primary" title="Đến vào ngày hôm sau">+1</sup>}
                      </span>
                      <span className="block text-xs text-muted-foreground">{trip.to}</span>
                    </p>
                  </div>
                  {/* điện thoại hẹp quá nên loại xe xuống dòng riêng */}
                  <p className="col-span-2 border-t pt-3 text-sm font-medium sm:hidden">{trip.vehicle}</p>
                  <p className="text-xl font-bold text-primary">{money(trip.price)}</p>
                  <Button className="h-10 px-5 font-semibold" aria-label={`Chọn chuyến ${value}`} onClick={() => choose(value)}>Chọn chuyến</Button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {!single && (
        <section id="popular" className="section-y">
          <div className="wrap">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2>Tuyến phổ biến</h2>
              <Link className="font-bold text-primary underline underline-offset-4" href="/tuyen-xe">Xem tất cả tuyến</Link>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {company.routes.map(({ from, to, image, price, minutes }) => (
                <li key={to}>
                  <button
                    type="button"
                    className="group w-full cursor-pointer overflow-hidden rounded-xl border text-left hover:shadow-lg"
                    onClick={() => {
                      find(from, to);
                      scrollToResults();
                    }}
                  >
                    <Image src={image.src} alt={image.alt} width={600} height={400} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-3/2 w-full object-cover" />
                    <span className="block p-4">
                      <span className="block text-lg font-bold group-hover:text-primary">{to}</span>
                      <span className="block text-sm text-muted-foreground">Từ {from}, {duration(minutes)}</span>
                      <span className="mt-2 block font-bold text-primary">{money(price)}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        className="m-auto w-[min(30rem,100%-2rem)] rounded-2xl text-foreground backdrop:bg-black/50"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="dialog-title" className="text-xl md:text-xl">{trip.from} đi {trip.to}</h2>
            <p className="text-sm text-muted-foreground">Xuất bến {time}, {trip.vehicle}</p>
          </div>
          <Button variant="ghost" size="icon" aria-label="Đóng" onClick={() => dialog.current?.close()}>
            <XIcon />
          </Button>
        </div>
        {sent ? (
          <p className="mt-6 rounded-lg bg-secondary p-4" role="status">Bản demo: thông tin hợp lệ nhưng chưa được gửi đi.</p>
        ) : (
          <form className="mt-5 grid grid-cols-2 gap-3" onSubmit={submit}>
            <div className="grid gap-1.5">
              <Label htmlFor="trip-date">Ngày đi</Label>
              <Input id="trip-date" type="date" className={field} required value={date} onFocus={setMin} aria-describedby="trip-error" onChange={(e) => {
                setDate(e.target.value);
                setError("");
              }} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="seats">Số vé</Label>
              <Input id="seats" name="seats" type="number" min={1} max={10} className={field} required value={seats} onChange={(e) => setSeats(e.target.value)} />
            </div>
            <div className="col-span-2 grid gap-1.5">
              <Label htmlFor="name">Họ tên</Label>
              <Input id="name" name="name" className={field} required pattern={namePattern} title="Nhập họ tên" autoComplete="name" />
            </div>
            <div className="col-span-2 grid gap-1.5">
              <Label htmlFor="phone">Số điện thoại</Label>
              <Input id="phone" name="phone" type="tel" className={field} required pattern={phonePattern} title="Số bắt đầu bằng 0 hoặc +84, ví dụ 0900 000 000" autoComplete="tel" />
            </div>
            <div className="col-span-2 grid gap-1.5">
              <Label htmlFor="message">Điểm đón, ghi chú (không bắt buộc)</Label>
              <Input id="message" name="message" className={field} />
            </div>
            <p className="col-span-2 flex items-baseline justify-between border-t pt-3">
              <span>Tổng tiền</span>
              <output className="text-2xl font-bold text-primary tabular-nums">{money(trip.price * count)}</output>
            </p>
            <p id="trip-error" className="col-span-2 text-sm font-medium text-destructive empty:hidden" role="alert">{error}</p>
            <Button type="submit" className="col-span-2 h-12 text-base font-bold">Gửi yêu cầu đặt vé</Button>
          </form>
        )}
        </div>
      </dialog>
    </>
  );
}
