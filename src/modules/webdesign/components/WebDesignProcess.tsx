import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { webDesignSteps } from "@/modules/webdesign/data/content";
import { SectionHeading } from "@/modules/webdesign/components/SectionHeading";

export function WebDesignProcess() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="process" className="relative overflow-hidden bg-[#f1f7ff] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="absolute -right-24 top-16 h-80 w-80 rounded-full bg-blue-200/45 blur-3xl" />
      <div className="relative mx-auto max-w-[1320px]">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <SectionHeading eyebrow="Quy trình làm việc" title="Rõ ràng từ ý tưởng đến ngày bàn giao" align="left" />
          <p className="max-w-xl pb-1 text-sm leading-7 text-slate-600 lg:justify-self-end">
            Cùng thống nhất mục tiêu và phạm vi trước khi thiết kế, sau đó lần lượt hoàn thiện giao diện, tính năng và nội dung bàn giao.
          </p>
        </div>

        <div className="relative mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[45px] hidden border-t-2 border-dashed border-blue-200 xl:block" />
          {webDesignSteps.map((step, index) => (
            <motion.article
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative z-10 min-h-[282px] rounded-3xl border border-white bg-white/90 p-6 shadow-[0_14px_38px_rgba(30,64,175,0.08)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white shadow-lg shadow-blue-600/20">{step.number}</span>
                <img src={step.image} alt={step.imageAlt} loading="lazy" decoding="async" className="h-[68px] w-[68px] object-contain" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              {index < webDesignSteps.length - 1 && <ArrowRight aria-hidden="true" className="absolute -right-3 top-9 z-20 hidden h-6 w-6 rounded-full bg-blue-500 p-1 text-white xl:block" />}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
