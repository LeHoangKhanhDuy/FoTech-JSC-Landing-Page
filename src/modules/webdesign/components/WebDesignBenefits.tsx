import { motion, useReducedMotion } from "framer-motion";
import { webDesignBenefits } from "@/modules/webdesign/data/content";
import { SectionHeading } from "@/modules/webdesign/components/SectionHeading";

export function WebDesignBenefits() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="benefits" className="relative bg-white px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px]">
        <SectionHeading
          eyebrow="Vì sao nên chọn FoTech Solutions"
          title="Không chỉ là một website, mà là giải pháp phù hợp với doanh nghiệp của bạn"
          description="Chúng tôi tập trung vào hiệu quả thực tế, giao diện đẹp, dễ quản trị và phù hợp với nhu cầu riêng của từng doanh nghiệp"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {webDesignBenefits.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group min-h-[275px] rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_16px_44px_rgba(30,64,175,0.07)] transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_22px_52px_rgba(30,64,175,0.13)]"
            >
              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-2xl bg-blue-50 p-1 transition-transform duration-300 group-hover:scale-105">
                <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold tracking-tight text-slate-900">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-6 text-slate-600">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
