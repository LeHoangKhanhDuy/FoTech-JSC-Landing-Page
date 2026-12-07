import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import heroDevices from "@/assets/webdesign/webdesign-hero-devices.webp";

interface WebDesignHeroProps {
  onConsult: () => void;
}

export function WebDesignHero({ onConsult }: WebDesignHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#eff6ff] pb-16 pt-32 sm:pt-36 lg:min-h-[720px] lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-48 top-24 h-[32rem] w-[32rem] rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute right-[-9rem] top-12 h-[38rem] w-[38rem] rounded-full bg-sky-200/45 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-24 rounded-[50%_50%_0_0] bg-white" />
        <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-2 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -26 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative z-10 max-w-[620px]"
        >
          <span className="inline-flex rounded-full bg-blue-200/50 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-600">
            Dịch vụ thiết kế website
          </span>
          <h1 className="mt-6 text-balance text-[2.2rem] font-black leading-[1.06] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[3.5rem]">
            Website chuyên nghiệp cho doanh nghiệp{" "}
            <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
              hiện đại
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Thiết kế website theo yêu cầu, giao diện hiện đại và dễ quản trị.<br />
            FoTech Solutions đồng hành từ ý tưởng đến khi website sẵn sàng hoạt động.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onConsult}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Nhận tư vấn miễn phí{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white/80 px-5 py-3 text-sm font-bold text-blue-700 transition hover:border-blue-400 hover:bg-white"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" /> Xem mẫu giao
              diện
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 28, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[780px] lg:-mr-8"
        >
          <div
            aria-hidden="true"
            className="absolute inset-12 rounded-full bg-blue-400/25 blur-[70px]"
          />
          <img
            src={heroDevices}
            alt="Minh họa giao diện website FoTech Solutions trên màn hình máy tính, laptop và điện thoại"
            className="relative z-10 block h-auto w-full object-contain drop-shadow-[0_28px_48px_rgba(37,99,235,0.15)]"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
      </div>
    </section>
  );
}
