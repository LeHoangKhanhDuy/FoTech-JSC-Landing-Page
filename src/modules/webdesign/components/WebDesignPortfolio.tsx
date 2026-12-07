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
          <SectionHeading eyebrow="Giao diện tiêu biểu" title="Khám phá các mẫu website" description="Chọn một mẫu để khám phá giao diện và thử các tính năng trực tiếp." align="left" />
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
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-blue-600">
                <img src={project.image} alt={`Trang chủ ${project.title}`} loading="lazy" decoding="async" className="aspect-video w-full border-b border-slate-100 object-cover object-top" />
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-semibold text-blue-600">{project.category}</p>
                  <h3 className="mt-1 text-lg font-extrabold text-slate-900">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700 group-hover:underline">
                    Xem live demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{project.title} (mở trong tab mới)</span>
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
