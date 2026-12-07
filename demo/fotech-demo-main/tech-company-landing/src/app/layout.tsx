import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { content } from "@/data/content";
import Scrollbar from "@/components/Scrollbar";
import "./globals.css";

const font = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin", "vietnamese"],
  adjustFontFallback: false, // Next chưa có số đo dự phòng cho Google Sans
});

export const metadata: Metadata = {
  title: { default: `${content.company} — Giải pháp công nghệ cho doanh nghiệp`, template: `%s | ${content.company}` },
  description: `${content.company} thiết kế website, phát triển phần mềm và đồng hành chuyển đổi số cùng doanh nghiệp.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={font.variable} data-overlayscrollbars-initialize data-scroll-behavior="smooth">
      <body data-overlayscrollbars-initialize>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <Header />
        <main>{children}</main>
        <Footer />
        <Scrollbar />
      </body>
    </html>
  );
}
