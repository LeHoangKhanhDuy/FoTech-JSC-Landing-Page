import type { Metadata } from "next";
import { Manrope, Noto_Serif_Display } from "next/font/google";
import { shop } from "@/data/content";
import "./globals.css";

const body = Manrope({ variable: "--font-body", subsets: ["latin", "vietnamese"] });
const display = Noto_Serif_Display({ variable: "--font-display", subsets: ["latin", "vietnamese"], weight: ["300", "400"] });

export const metadata: Metadata = {
  title: `${shop.name} — ${shop.kind}`,
  description: `${shop.name}: thực đơn, giờ mở cửa và đặt bàn trực tuyến.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
