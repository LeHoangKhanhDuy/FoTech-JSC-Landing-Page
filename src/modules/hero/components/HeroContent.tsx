import { ArrowRight } from "lucide-react";
import StarBorder from "@/components/ui/StarBorder";

interface HeroContentProps {
  onOpenTrial?: () => void;
  onOpenConsulting?: () => void;
  className?: string;
}

export default function HeroContent({
  onOpenTrial,
  onOpenConsulting,
  className = "",
}: HeroContentProps) {
  const handleTrial = () => {
    if (onOpenTrial) {
      onOpenTrial();
    } else {
      const elem = document.getElementById("solutions");
      elem?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleConsulting = () => {
    if (onOpenConsulting) {
      onOpenConsulting();
    } else {
      const elem = document.getElementById("contact");
      elem?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`mx-auto max-w-4xl text-center flex flex-col items-center justify-center ${className}`}>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.12]">
        Hệ sinh thái giải pháp số{" "}
        <span className="text-blue-600 dark:text-blue-400">
          toàn diện
        </span>
      </h1>

      <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
        FoTech Solutions cung cấp FoHRM cho quản trị nhân sự, FoMed cho phòng khám,
        FoSales cho bán hàng tại quầy và dịch vụ thiết kế website theo yêu cầu.
      </p>

      <div className="mt-6 sm:mt-8 flex flex-col items-center justify-center sm:flex-row gap-3.5 w-full sm:w-auto">
        <StarBorder
          as="button"
          onClick={handleTrial}
          color="white"
          speed="6s"
          backgroundColor="#2563eb"
          textColor="#ffffff"
          borderColor="#3b82f6"
          className="w-full sm:w-auto text-sm sm:text-base cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <span className="flex items-center justify-center gap-2">
            <span>Dùng thử miễn phí</span>
            <ArrowRight className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
        </StarBorder>

        <button
          type="button"
          onClick={handleConsulting}
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-[20px] bg-white hover:bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 shadow-sm font-bold py-[14px] px-[26px] text-[16px] transition-all hover:scale-[1.02] cursor-pointer"
        >
          Nhận báo giá
        </button>
      </div>
    </div>
  );
}
