import { ArrowRight } from "lucide-react";
import ideaArt from "@/assets/webdesign/webdesign-icon-idea.webp";

interface WebDesignClosingCtaProps {
  onConsult: () => void;
}

export function WebDesignClosingCta({ onConsult }: WebDesignClosingCtaProps) {
  return (
    <section className="relative overflow-hidden bg-[#eaf4ff] px-5 py-16 text-center sm:px-8 sm:py-20">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[-7rem] h-72 rounded-[50%_50%_0_0] bg-gradient-to-r from-blue-200/55 via-white/70 to-sky-200/55" />
      <img src={ideaArt} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute -right-8 top-1/2 hidden h-52 w-52 -translate-y-1/2 object-contain opacity-80 lg:block" />
      <div className="relative mx-auto max-w-3xl">
        <span className="inline-flex rounded-full border border-blue-200 bg-white/70 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-blue-600">Sẵn sàng bắt đầu?</span>
        <h2 className="mt-4 text-balance text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Cùng FoTech Solutions xây dựng website phù hợp với doanh nghiệp của bạn</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">Hãy liên hệ để được tư vấn miễn phí và nhận phương án phù hợp với mục tiêu của bạn.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={onConsult} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Nhận tư vấn miễn phí <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
          <a href="#projects" className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:border-blue-400">Xem concept giao diện</a>
        </div>
      </div>
    </section>
  );
}
