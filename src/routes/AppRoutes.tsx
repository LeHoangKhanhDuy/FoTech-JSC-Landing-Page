import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import SEO from '@/components/common/SEO';
import ScrollToTopOnNavigate from '@/components/common/ScrollToTopOnNavigate';
import { getNavbarPageConfig } from '@/components/layout/navbar/navbarData';

function RouteFavicon() {
  const { pathname } = useLocation();

  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!favicon) return;

    const { logoSrc } = getNavbarPageConfig(pathname);
    favicon.href = logoSrc ?? '/FINA_Logo.png';
    favicon.type = logoSrc ? 'image/webp' : 'image/png';
  }, [pathname]);

  return null;
}

const CorporateHomePage = lazy(() => import('@/pages/CorporateHomePage'));
const FoHRMHomePage = lazy(() => import('@/pages/FoHRMHomePage'));
const FoSalesHomePage = lazy(() => import('@/pages/FoSalesHomePage'));
const FoMedHomePage = lazy(() => import('@/pages/FoMedHomePage'));
const WebDesignHomePage = lazy(() => import('@/pages/WebDesignHomePage'));

export default function AppRoutes() {
  const { search, hash } = useLocation();
  return (
    <>
      <SEO />
      <RouteFavicon />
      <ScrollToTopOnNavigate />
      <Suspense fallback={<div className="min-h-screen bg-white dark:bg-slate-950" />}>
        <Routes>
          <Route path="/" element={<CorporateHomePage />} />
          <Route path="/app/fohrm" element={<FoHRMHomePage />} />
          <Route path="/app/fosales" element={<FoSalesHomePage />} />
          <Route path="/app/fomed" element={<FoMedHomePage />} />
          <Route path="/app/webdesign" element={<WebDesignHomePage />} />
          {["fohrm", "fomed", "fosales", "webdesign"].map((slug) => (
            <Route key={slug} path={"/" + slug} element={<Navigate to={{ pathname: "/app/" + slug, search, hash }} replace />} />
          ))}
        </Routes>
      </Suspense>
    </>
  );
}

