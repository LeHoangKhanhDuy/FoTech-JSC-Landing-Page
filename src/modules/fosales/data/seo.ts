const canonical = "https://www.fotech.solutions/app/fosales";
const description = "FoSales là phần mềm bán hàng POS trên web của FoTech Solutions. Quét mã vạch, mở nhiều hóa đơn, theo dõi tồn kho và nhận thanh toán ngay tại quầy.";
const ogImage = "https://www.fotech.solutions/fosales-og-image.png";

export const foSalesSeo = {
  title: "FoSales | Phần mềm bán hàng POS tại quầy trên web",
  canonical,
  description,
  keywords: "FoSales, FoTech Solutions, phần mềm bán hàng POS, bán hàng tại quầy, quét mã vạch, thanh toán QR, phần mềm thu ngân",
  ogImage,
  ogImageAlt: "FoSales – Màn hình bán hàng tại quầy với danh sách sản phẩm và hóa đơn",
  schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": canonical + "#software",
        name: "FoSales",
        url: canonical,
        description,
        image: ogImage,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: "vi",
        publisher: { "@id": "https://www.fotech.solutions/#organization" },
        featureList: ["Nhiều hóa đơn song song", "Quét mã vạch", "Cảnh báo tồn kho", "Giảm giá", "Thanh toán QR"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "FoTech Solutions", item: "https://www.fotech.solutions/" },
          { "@type": "ListItem", position: 2, name: "FoSales", item: canonical },
        ],
      },
    ],
  },
};
