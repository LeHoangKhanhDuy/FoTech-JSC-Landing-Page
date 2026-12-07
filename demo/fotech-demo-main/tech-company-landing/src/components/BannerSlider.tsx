"use client";

import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Swiper as SwiperClass } from "swiper";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Button, buttonVariants } from "@/components/ui/button";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";

const control = "border-white/40 bg-transparent text-white hover:bg-white hover:text-brand-dark";

export default function BannerSlider() {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const init = (instance: SwiperClass) => {
    setSwiper(instance);
    // người dùng tắt chuyển động: không tự chạy, đổi slide tức thì
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      instance.params.speed = 0;
      instance.autoplay.stop();
      setPlaying(false);
    }
  };

  const toggle = () => {
    if (!swiper) return;
    if (playing) swiper.autoplay.stop();
    else swiper.autoplay.start();
    setPlaying(!playing);
  };

  return (
    <section className="banner relative bg-primary text-white" aria-roledescription="carousel" aria-label="Banner giới thiệu">
      <Swiper
        modules={[A11y, Autoplay, Pagination]}
        speed={700}
        rewind
        autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ el: ".banner-dots", clickable: true }}
        onSwiper={init}
        onSlideChange={(instance) => setActive(instance.activeIndex)}
      >
        {content.slides.map(({ title, text, cta, image }, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <SwiperSlide key={title} className="h-auto!">
              {/* slide đang ẩn thì không cho Tab vào */}
              <div className="grid h-full md:min-h-[min(40rem,calc(100svh-5rem))] md:grid-cols-[5fr_6fr]" inert={index !== active}>
                <div className="relative h-64 sm:h-80 md:order-2 md:h-auto">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" preload={index === 0} loading={index === 0 ? undefined : "eager"} />
                </div>
                <div className="flex flex-col justify-center px-5 pt-10 pb-28 md:pr-12 md:pl-[max(1.25rem,calc((100vw-1160px)/2))]">
                  <Heading className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] tracking-tight text-white">{title}</Heading>
                  <p className="mt-5 max-w-[46ch] text-lg text-white/85">{text}</p>
                  <Link className={cn(buttonVariants(), "mt-8 h-12 self-start bg-white px-6 text-base text-brand-dark hover:bg-white/90")} href={cta.href}>
                    {cta.label}
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="absolute bottom-8 left-5 z-10 flex items-center gap-2 md:left-[max(1.25rem,calc((100vw-1160px)/2))]">
        <Button variant="outline" size="icon-lg" className={control} aria-label="Slide trước" onClick={() => swiper?.slidePrev()}>
          <ChevronLeftIcon />
        </Button>
        <Button variant="outline" size="icon-lg" className={control} aria-label="Slide sau" onClick={() => swiper?.slideNext()}>
          <ChevronRightIcon />
        </Button>
        <Button variant="outline" size="icon-lg" className={control} aria-label={playing ? "Tạm dừng" : "Tự chạy"} onClick={toggle}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </Button>
        <div className="banner-dots ml-3 flex w-auto! items-center" />
      </div>
    </section>
  );
}
