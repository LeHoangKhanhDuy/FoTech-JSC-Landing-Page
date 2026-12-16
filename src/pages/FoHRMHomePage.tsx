import { useEffect, useRef } from "react";
import CorporateNavbar from "@/components/layout/CorporateNavbar";
import Hero from "@/modules/fohrm/hero/components";
import BentoSection from "@/modules/fohrm/bento/components/BentoSection";
import HowItWorksSection from "@/modules/fohrm/howitwork/components/HowItWorksSection";
import PricingSection from "@/modules/fohrm/pricing/components/FoHrmPricing";
import CorporateFooter from "@/components/layout/CorporateFooter";
import CtaSection from "@/modules/cta/components/CtaSection";

export default function FoHRMHomePage() {
  const hasInitializedRef = useRef(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;

    const lenis = (
      window as unknown as {
        __lenis?: {
          scrollTo: (target: number, options?: { immediate?: boolean }) => void;
        };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#020817] text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300">
      <CorporateNavbar />
      <main>
        <Hero />
        <BentoSection />
        <HowItWorksSection />
        <PricingSection />
        <CtaSection />
      </main>
      <CorporateFooter />
    </div>
  );
}
