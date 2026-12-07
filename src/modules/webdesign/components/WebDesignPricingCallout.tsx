import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import codeArt from "@/assets/webdesign/webdesign-art-code.webp";

interface WebDesignPricingCalloutProps {
  onConsult: () => void;
}

const notes = ["Báo giá theo phạm vi thực tế", "Thống nhất yêu cầu trước khi triển khai", "Tư vấn phương án phù hợp"];

export function WebDesignPricingCallout({ onConsult }: WebDesignPricingCalloutProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="pricing" className="bg-[#071f55] py-12 sm:py-16">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-[#071f55] px-5 text-white sm:px-8"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(0,147,255,0.5),transparent_46%),linear-gradient(110deg,transparent_45%,rgba(19,103,228,0.3))]" />
        <div className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-4 rounded-xl px-1 py-9 sm:px-2 lg:grid-cols-[1fr_0.8fr] lg:px-4 lg:py-12">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-blue-300/30 bg-blue-400/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-blue-200">Báo giá</span>
          <h2 className="mt-4 text-balance text-3xl font-black tracking-tight sm:text-4xl">Chi phí phù hợp với nhu cầu thực tế</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">Mỗi dự án sẽ có mức chi phí khác nhau tùy theo tính năng và yêu cầu cụ thể. Hãy liên hệ để được tư vấn và báo giá chi tiết.</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {notes.map((note) => <li key={note} className="flex items-center gap-2 text-xs font-medium text-blue-50 sm:text-sm"><Check className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />{note}</li>)}
          </ul>
          <button type="button" onClick={onConsult} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/25 transition hover:-translate-y-0.5 hover:bg-blue-400">
            Nhận báo giá ngay <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="relative z-10 mx-auto flex h-48 w-full max-w-[390px] items-center justify-center sm:h-56 lg:h-64">
          <img src={codeArt} alt="Minh họa giao diện và công cụ phát triển website" loading="lazy" decoding="async" className="h-full w-full object-contain drop-shadow-[0_18px_25px_rgba(0,117,255,0.35)]" />
        </div>
        </div>
      </motion.div>
    </section>
  );
}
