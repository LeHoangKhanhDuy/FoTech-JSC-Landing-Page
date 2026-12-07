import { lazy, Suspense, useState } from "react";
import CorporateFooter from "@/components/layout/CorporateFooter";
import CorporateNavbar from "@/components/layout/CorporateNavbar";
import SEO from "@/components/common/SEO";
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
      <SEO
        title="Thiết kế Website chuyên nghiệp | FoTech Solutions"
        description="FoTech Solutions thiết kế website doanh nghiệp theo yêu cầu với giao diện UI/UX hiện đại, responsive, dễ quản trị và tối ưu cấu trúc SEO. Nhận tư vấn và báo giá phù hợp."
        ogDescription="Thiết kế website theo yêu cầu cho doanh nghiệp: giao diện hiện đại, trải nghiệm đa thiết bị và giải pháp phù hợp với mục tiêu kinh doanh."
        keywords="thiết kế website, thiết kế website chuyên nghiệp, thiết kế website doanh nghiệp, thiết kế UI UX, thiết kế website chuẩn SEO, làm website theo yêu cầu, FoTech Solutions thiết kế web"
        canonical="https://www.fotech.solutions/app/webdesign"
        ogImage="/fotech-og-image.png"
        ogImageAlt="FoTech Solutions - dịch vụ thiết kế website cho doanh nghiệp"
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Dịch vụ thiết kế website FoTech Solutions",
          provider: { "@type": "Organization", name: "FoTech Solutions", url: "https://www.fotech.solutions" },
          serviceType: "Thiết kế website và giao diện UI/UX",
          areaServed: { "@type": "Country", name: "Vietnam" },
          url: "https://www.fotech.solutions/app/webdesign",
          description: "Thiết kế website theo yêu cầu với giao diện responsive, dễ quản trị và cấu trúc thân thiện với công cụ tìm kiếm.",
        }}
      />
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
