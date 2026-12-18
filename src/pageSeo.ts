import { foSalesSeo } from "./modules/fosales/data/seo";

const origin = "https://www.fotech.solutions";
const publisher = { "@id": origin + "/#organization" };

export interface PageSeo {
  title: string;
  canonical: string;
  description: string;
  keywords: string;
  ogImage: string;
  ogImageAlt: string;
  schema: object;
}

function productPage(
  path: string,
  name: string,
  metadata: Omit<PageSeo, "canonical" | "schema">,
  details: Record<string, unknown>,
): PageSeo {
  const canonical = origin + path;
  return {
    ...metadata,
    canonical,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          name,
          url: canonical,
          description: metadata.description,
          image: metadata.ogImage,
          ...details,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "FoTech Solutions", item: origin + "/" },
            { "@type": "ListItem", position: 2, name, item: canonical },
          ],
        },
      ],
    },
  };
}

const software = {
  "@type": "SoftwareApplication",
  operatingSystem: "Web",
  applicationCategory: "BusinessApplication",
  inLanguage: "vi",
  publisher,
};

export const pageSeo: Record<string, PageSeo> = {
  "/": {
    title: "FoTech Solutions | Phần mềm quản lý và thiết kế website",
    canonical: origin + "/",
    description: "FoTech Solutions cung cấp phần mềm quản lý nhân sự FoHRM, quản lý phòng khám FoMed, bán hàng POS FoSales và dịch vụ thiết kế website cho doanh nghiệp Việt Nam.",
    keywords: "FoTech Solutions, FoHRM, FoMed, FoSales, phần mềm quản lý doanh nghiệp, thiết kế website",
    ogImage: origin + "/fotech-og-image.png",
    ogImageAlt: "FoTech Solutions – Hệ sinh thái giải pháp công nghệ",
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": origin + "/#home",
      name: "FoTech Solutions",
      url: origin + "/",
      isPartOf: { "@id": origin + "/#website" },
      about: publisher,
      mainEntity: {
        "@type": "ItemList",
        name: "Sản phẩm và dịch vụ của FoTech Solutions",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "FoHRM – Quản trị nhân sự", url: origin + "/app/fohrm" },
          { "@type": "ListItem", position: 2, name: "FoMed – Quản lý phòng khám", url: origin + "/app/fomed" },
          { "@type": "ListItem", position: 3, name: "FoSales – Bán hàng tại quầy", url: origin + "/app/fosales" },
          { "@type": "ListItem", position: 4, name: "Thiết kế website", url: origin + "/app/webdesign" },
        ],
      },
      inLanguage: "vi-VN",
    },
  },
  "/app/fohrm": productPage("/app/fohrm", "FoHRM", {
    title: "FoHRM | Phần mềm quản lý nhân sự, chấm công và tính lương",
    description: "FoHRM giúp doanh nghiệp quản lý hồ sơ nhân sự, chấm công, phân ca, duyệt đơn và tự động tính lương. Dùng thử miễn phí 14 ngày cùng FoTech Solutions.",
    keywords: "FoHRM, FoTech HRM, phần mềm quản lý nhân sự, chấm công FaceID, tính lương tự động, FoTech Solutions",
    ogImage: origin + "/fohrm-og-image.png",
    ogImageAlt: "FoHRM – Quản trị nhân sự, chấm công và tính lương",
  }, {
    ...software,
    alternateName: ["FoTech HRM", "FoTech FoHRM"],
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      price: "2760000",
      description: "Gói Starter, thanh toán 2.760.000 đ/năm (tương đương 230.000 đ/tháng).",
    },
  }),
  "/app/fomed": productPage("/app/fomed", "FoMed", {
    title: "FoMed | Phần mềm quản lý phòng khám và hồ sơ y tế",
    description: "FoMed hỗ trợ phòng khám quản lý lịch hẹn, bệnh nhân, bệnh án điện tử, kê đơn và kho thuốc trên một nền tảng của FoTech Solutions.",
    keywords: "FoMed, phần mềm quản lý phòng khám, lịch hẹn khám, bệnh án điện tử, quản lý bệnh nhân",
    ogImage: origin + "/fomed-og-image.png",
    ogImageAlt: "FoMed – Phần mềm quản lý phòng khám và hồ sơ y tế",
  }, software),
  "/app/fosales": foSalesSeo,
  "/app/webdesign": productPage("/app/webdesign", "Thiết kế website", {
    title: "Thiết kế website chuyên nghiệp theo yêu cầu | FoTech Solutions",
    description: "FoTech Solutions thiết kế website doanh nghiệp theo yêu cầu, tối ưu cho điện thoại và máy tính. Xem mẫu website, quy trình triển khai và nhận báo giá.",
    keywords: "thiết kế website, thiết kế website doanh nghiệp, thiết kế UI UX, thiết kế website chuẩn SEO, FoTech Solutions",
    ogImage: origin + "/fotech-og-image.png",
    ogImageAlt: "FoTech Solutions – Dịch vụ thiết kế website cho doanh nghiệp",
  }, {
    "@type": "Service",
    provider: publisher,
    serviceType: "Thiết kế website và giao diện UI/UX",
    areaServed: { "@type": "Country", name: "Việt Nam" },
  }),
};

export function getMetaTags(page: PageSeo) {
  return {
    name: {
      description: page.description,
      keywords: page.keywords,
      "twitter:card": "summary_large_image",
      "twitter:title": page.title,
      "twitter:description": page.description,
      "twitter:image": page.ogImage,
      "twitter:image:alt": page.ogImageAlt,
    },
    property: {
      "og:type": "website",
      "og:url": page.canonical,
      "og:title": page.title,
      "og:description": page.description,
      "og:image": page.ogImage,
      "og:image:alt": page.ogImageAlt,
      "og:image:width": "1672",
      "og:image:height": "941",
      "og:image:type": "image/png",
    },
  };
}
