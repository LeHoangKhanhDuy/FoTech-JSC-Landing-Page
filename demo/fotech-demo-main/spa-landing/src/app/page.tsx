import Image from "next/image";
import Booking from "@/components/Booking";
import { buttonVariants } from "@/components/ui/button";
import { spa, telHref } from "@/data/content";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <header className="wrap flex items-center justify-between gap-4 py-5">
        <a className="font-heading text-xl whitespace-nowrap text-primary md:text-2xl" href="#top">{spa.name}</a>
        <nav className="flex items-center gap-6 text-sm font-semibold">
          <a className="underline-offset-8 hover:underline max-sm:hidden" href="#treatments">Liệu trình</a>
          <a className={cn(buttonVariants(), "h-11 px-5")} href="#booking">Đặt lịch</a>
        </nav>
      </header>

      <main id="top">
        <section className="grid items-center gap-10 md:grid-cols-[1fr_1.15fr] md:gap-16">
          <div className="px-5 pt-8 md:py-24 md:pr-0 md:pl-[max(1.25rem,calc((100vw-1120px)/2))]">
            <h1 className="text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.2] text-primary">Một giờ chỉ dành cho bạn</h1>
            <p className="mt-6 max-w-[40ch] text-lg text-muted-foreground">
              Massage và chăm sóc da trong phòng riêng yên tĩnh. Mở cửa {spa.open} đến {spa.close} mỗi ngày.
            </p>
            <a className={cn(buttonVariants(), "mt-9 h-13 px-8 text-base")} href="#treatments">Xem liệu trình</a>
          </div>
          <div className="relative aspect-4/3 overflow-hidden md:aspect-auto md:h-[min(40rem,80svh)] md:rounded-bl-[14rem]">
            <Image src={`${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/hero.jpg`} alt="Khách nằm thư giãn trong lúc được massage lưng" fill preload sizes="(min-width: 768px) 54vw, 100vw" className="object-cover object-[35%_50%]" />
          </div>
        </section>

        <Booking />
      </main>

      <footer className="border-t py-14 text-center">
        <p className="font-heading text-3xl text-primary">{spa.name}</p>
        <p className="mt-4 px-5">{spa.address}</p>
        <a className="mt-1 inline-block font-semibold underline underline-offset-4" href={telHref}>{spa.phone}</a>
        <p className="mt-8 text-sm text-muted-foreground">© {new Date().getFullYear()} {spa.name}. Nội dung mẫu để demo.</p>
      </footer>
    </>
  );
}
