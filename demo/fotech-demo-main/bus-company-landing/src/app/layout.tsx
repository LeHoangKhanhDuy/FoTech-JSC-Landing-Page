import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import Scrollbar from "@/components/Scrollbar";
import { company } from "@/data/content";
import "./globals.css";

const body = Be_Vietnam_Pro({ variable: "--font-body", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: `${company.name} — Đặt vé xe khách`, template: `%s | ${company.name}` },
  description: `${company.name}: lịch chạy, giá vé các tuyến xe khách và đặt vé trực tuyến.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={body.variable} data-overlayscrollbars-initialize data-scroll-behavior="smooth">
      <body data-overlayscrollbars-initialize>
        <Header />
        {/* trang ngắn (404) vẫn đẩy footer xuống đáy */}
        <main className="min-h-[60svh]">{children}</main>
        <Footer />
        <MobileBar />
        <Scrollbar />
      </body>
    </html>
  );
}
