import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import supportArt from "@/assets/webdesign/webdesign-art-support.webp";
import { webDesignFaqs } from "@/modules/webdesign/data/content";
import { SectionHeading } from "@/modules/webdesign/components/SectionHeading";

interface WebDesignFaqProps {
  onConsult: () => void;
}

export function WebDesignFaq({ onConsult }: WebDesignFaqProps) {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="faq"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <SectionHeading eyebrow="Câu hỏi thường gặp" title="Một số thắc mắc thường gặp" align="left" />
        <div className="mt-9 grid gap-5 lg:grid-cols-[1.45fr_0.75fr]">
          <div className="space-y-3">
            {webDesignFaqs.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question} className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? "border-blue-200 bg-blue-50/55" : "border-slate-200 bg-white"}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`webdesign-faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                  >
                    <span className="text-sm font-bold text-slate-900">{item.question}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-blue-600 transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  <div
                    id={`webdesign-faq-answer-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 text-sm leading-6 text-slate-600 sm:px-5">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#eef6ff] via-[#eaf3ff] to-[#d5e7ff] p-6 sm:p-8">
            <div className="absolute right-0 top-0 h-52 w-52 opacity-90">
              <img src={supportArt} alt="Minh họa đội ngũ hỗ trợ tư vấn" loading="lazy" decoding="async" className="h-full w-full object-contain" />
            </div>

            <h3 className="relative z-10 mt-5 text-xl font-black text-slate-900">Bạn cần trao đổi thêm?</h3>
            <p className="relative z-10 mt-2 max-w-sm text-sm leading-6 text-slate-600">Đội ngũ FoTech Solutions sẵn sàng lắng nghe nhu cầu và tư vấn hướng triển khai phù hợp.</p>
            <button type="button" onClick={onConsult} className="relative z-10 mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700">Liên hệ tư vấn <span aria-hidden="true">→</span></button>
          </aside>
        </div>
      </div>
    </motion.section>
  );
}
