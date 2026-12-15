import { lazy, Suspense, useState } from "react";
import { useLocation } from "react-router-dom";
import HomeMenu from "./navbar/HomeMenu";
import { getNavbarPageConfig } from "./navbar/navbarData";

const ContactModal = lazy(() => import("@/modules/contact/components/ContactModal"));

export default function CorporateNavbar() {
  const { pathname } = useLocation();
  const config = getNavbarPageConfig(pathname);
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <HomeMenu config={config} onConsult={() => setOpen(true)} />
      {isOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={isOpen}
            onClose={() => setOpen(false)}
            type={config.productId === "fohrm" || config.productId === "fomed" ? "trial" : "consulting"}
            defaultProductId={config.productId}
          />
        </Suspense>
      )}
    </>
  );
}
