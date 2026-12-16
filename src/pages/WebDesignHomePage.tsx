import { lazy, Suspense, useState } from "react";
import CorporateFooter from "@/components/layout/CorporateFooter";
import CorporateNavbar from "@/components/layout/CorporateNavbar";
import { WebDesignBenefits } from "@/modules/webdesign/components/WebDesignBenefits";
import { WebDesignClosingCta } from "@/modules/webdesign/components/WebDesignClosingCta";
import { WebDesignFaq } from "@/modules/webdesign/components/WebDesignFaq";
import { WebDesignHero } from "@/modules/webdesign/components/WebDesignHero";
import { WebDesignPortfolio } from "@/modules/webdesign/components/WebDesignPortfolio";
import { WebDesignPricingCallout } from "@/modules/webdesign/components/WebDesignPricingCallout";
import { WebDesignProcess } from "@/modules/webdesign/components/WebDesignProcess";
import { WebDesignTypes } from "@/modules/webdesign/components/WebDesignTypes";

const ContactModal = lazy(() => import("@/modules/contact/components/ContactModal"));

export default function WebDesignHomePage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const openContact = () => setIsContactOpen(true);

  return (
    <div className="min-h-screen overflow-hidden bg-white font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      <CorporateNavbar />
      <main>
        <WebDesignHero onConsult={openContact} />
        <WebDesignBenefits />
        <WebDesignProcess />
        <WebDesignPortfolio onConsult={openContact} />
        <WebDesignTypes onConsult={openContact} />
        <WebDesignPricingCallout onConsult={openContact} />
        <WebDesignFaq onConsult={openContact} />
        <WebDesignClosingCta onConsult={openContact} />
      </main>
      <CorporateFooter />
      {isContactOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
            type="consulting"
            defaultProductId="website"
            title="Tư vấn thiết kế website"
            subtitle="Chia sẻ nhu cầu để FoTech Solutions tư vấn phương án phù hợp với doanh nghiệp của bạn."
          />
        </Suspense>
      )}
    </div>
  );
}
