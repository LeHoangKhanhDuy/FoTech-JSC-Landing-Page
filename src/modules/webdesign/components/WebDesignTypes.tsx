import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { webDesignTypes } from "@/modules/webdesign/data/content";
import { SectionHeading } from "@/modules/webdesign/components/SectionHeading";

interface WebDesignTypesProps {
  onConsult: () => void;
}

export function WebDesignTypes({ onConsult }: WebDesignTypesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      
      <div className="relative mx-auto max-w-[1320px]">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <SectionHeading eyebrow="Các loại website" title="Chúng tôi có thể giúp gì cho bạn?" align="left" />
          <p className="max-w-xl pb-1 text-sm leading-7 text-slate-600 lg:justify-self-end">Từ trang giới thiệu đến cửa hàng trực tuyến hay hệ thống nghiệp vụ riêng, cùng chọn giải pháp phù hợp với nhu cầu thực tế.</p>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {webDesignTypes.map((type, index) => (
            <motion.button
              type="button"
              onClick={onConsult}
              key={type.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.055 }}
              className="group flex min-h-[132px] items-center gap-4 rounded-2xl border border-blue-100/70 bg-white/90 p-4 text-left shadow-[0_9px_26px_rgba(30,64,175,0.055)] transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_15px_35px_rgba(30,64,175,0.11)] sm:p-5"
            >
              <span className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-sky-100 p-1">
                <img src={type.image} alt={type.alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-extrabold text-slate-900">{type.title}</span>
                <span className="mt-1.5 block text-sm leading-5 text-slate-600">{type.description}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" aria-hidden="true" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
