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
import { company } from "@/data/content";
import { cn } from "@/lib/utils";

const control = "border-white/50 bg-black/20 text-white hover:bg-white hover:text-foreground";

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
    <section className="banner relative bg-foreground text-white" aria-roledescription="carousel" aria-label="Banner giới thiệu">
      <Swiper
        modules={[A11y, Autoplay, Pagination]}
        speed={700}
        rewind
        autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ el: ".banner-dots", clickable: true }}
        onSwiper={init}
        onSlideChange={(instance) => setActive(instance.activeIndex)}
      >
        {company.slides.map(({ title, text, cta, image }, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <SwiperSlide key={title} className="h-auto!">
              {/* slide đang ẩn thì không cho Tab vào */}
              <div className="relative flex h-full min-h-[28rem] items-center md:min-h-[34rem]" inert={index !== active}>
                <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" preload={index === 0} loading={index === 0 ? undefined : "eager"} />
                <div className="absolute inset-0 bg-black/50" />
                <div className="wrap relative pt-12 pb-32">
                  <Heading className="max-w-[18ch] text-[clamp(2rem,5vw,3.5rem)] leading-[1.15]">{title}</Heading>
                  <p className="mt-4 max-w-[48ch] text-lg">{text}</p>
                  <Link className={cn(buttonVariants(), "mt-7 h-12 px-6 text-base font-bold")} href={cta.href}>
                    {cta.label}
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="absolute bottom-16 left-[max(1.25rem,calc((100%-1120px)/2))] z-10 flex items-center gap-2">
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
