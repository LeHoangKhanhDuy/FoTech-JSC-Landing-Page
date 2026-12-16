import { Suspense, lazy, useState } from "react";
import CorporateNavbar from "@/components/layout/CorporateNavbar";
import {
  FoMedFooter,
  FoMedFeatures,
  FoMedHero,
  FoMedPricing,
  FoMedWorkflow,
} from "@/modules/fomed/components";

const ContactModal = lazy(() => import("@/modules/contact/components/ContactModal"));

export default function FoMedHomePage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-[#0B4F4A] selection:text-white">
      <CorporateNavbar />
      <main>
        <FoMedHero onStartTrial={() => setIsContactOpen(true)} />
        <FoMedFeatures />
        <FoMedWorkflow onContact={() => setIsContactOpen(true)} />
        <FoMedPricing onContact={() => setIsContactOpen(true)} />
      </main>
      <FoMedFooter />
      {isContactOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
            type="demo"
            defaultProductId="fomed"
          />
        </Suspense>
      )}
    </div>
  );
}
