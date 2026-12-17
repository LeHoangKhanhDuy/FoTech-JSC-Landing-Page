const canonical = "https://www.fotech.solutions/app/fosales";
const description = "Bán hàng tại quầy, thanh toán gọn lẹ với FoSales. Quét mã vạch, xử lý nhiều hóa đơn, nhận cảnh báo tồn kho và thanh toán QR ngay trên web.";
const ogImage = "https://www.fotech.solutions/fosales-og-image.png?v=f3ec408b";

export const foSalesSeo = {
  title: "FoSales | Phần mềm bán hàng POS tại quầy trên web",
  canonical,
  description,
  keywords: "FoSales, FoTech Solutions, phần mềm bán hàng POS, bán hàng tại quầy, quét mã vạch, thanh toán QR, phần mềm thu ngân",
  ogImage,
  ogImageAlt: "Màn hình bán hàng FoSales hiển thị danh sách sản phẩm, giỏ hàng và số tiền cần thanh toán sau khi áp dụng mã giảm giá.",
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
