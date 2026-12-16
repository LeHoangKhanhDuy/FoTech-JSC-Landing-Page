import CorporateNavbar from "@/components/layout/CorporateNavbar";
import CorporateFooter from "@/components/layout/CorporateFooter";
import WhyTrustFoTech from "@/modules/marketing/components/WhyTrustFoTech";
import CtaSection from "@/modules/cta/components/CtaSection";
import HeroCard from "@/modules/hero/components/HeroCard";
import { ServicesSection } from "@/modules/pricing/components";
import { IntegrationFeatureSection } from "@/modules/feature/components";

export default function CorporateHomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300">
      <CorporateNavbar />
      <main>
        <HeroCard />
        <WhyTrustFoTech />
        <ServicesSection />
        <IntegrationFeatureSection />
        <CtaSection />
      </main>
      <CorporateFooter />
    </div>
  );
}
