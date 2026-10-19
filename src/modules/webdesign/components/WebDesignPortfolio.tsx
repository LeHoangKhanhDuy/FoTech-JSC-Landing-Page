import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { webDesignProjects } from "@/modules/webdesign/data/content";
import { SectionHeading } from "@/modules/webdesign/components/SectionHeading";

interface WebDesignPortfolioProps {
  onConsult: () => void;
}

export function WebDesignPortfolio({ onConsult }: WebDesignPortfolioProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Giao diện tiêu biểu" title="Một số concept website FoTech có thể xây dựng" description="Các hình minh họa dưới đây là concept tham khảo cho từng nhóm website, không phải dự án khách hàng đã triển khai." align="left" />
          <button type="button" onClick={onConsult} className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 sm:self-auto">
            Trao đổi dự án <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {webDesignProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_16px_42px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(15,23,42,0.12)]"
            >
              <div className={`relative flex h-[250px] items-center justify-center overflow-hidden bg-gradient-to-br ${project.theme} px-5 pt-5`}>
                <span className="absolute left-5 top-5 rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[9px] font-extrabold tracking-[0.14em] text-blue-700">{project.tag} · MINH HỌA</span>
                <div className="absolute inset-x-10 bottom-0 h-28 rounded-full bg-white/60 blur-3xl" />
                <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" className="relative z-10 h-[205px] w-full object-contain drop-shadow-[0_16px_20px_rgba(30,64,175,0.16)] transition duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">{project.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-blue-600">{project.category}</p>
                  </div>
                  <button type="button" aria-label={`Tư vấn ${project.title}`} onClick={onConsult} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{project.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
