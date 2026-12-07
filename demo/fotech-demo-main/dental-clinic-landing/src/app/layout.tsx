import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import { clinic } from "@/data/content";
import Scrollbar from "@/components/Scrollbar";
import "./globals.css";

const font = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin", "vietnamese"],
  adjustFontFallback: false, // Next chưa có số đo dự phòng cho Google Sans
});

export const metadata: Metadata = {
  title: { default: `${clinic.name} — Răng hàm mặt`, template: `%s | ${clinic.name}` },
  description: `${clinic.name}: niềng răng, implant, nhổ răng khôn và điều trị tổng quát. Đặt lịch khám trực tuyến.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={font.variable} data-overlayscrollbars-initialize data-scroll-behavior="smooth">
      <body data-overlayscrollbars-initialize>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBar />
        <Scrollbar />
      </body>
    </html>
  );
}
