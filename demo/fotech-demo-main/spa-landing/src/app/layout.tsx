import type { Metadata } from "next";
import { Mulish, Playfair_Display } from "next/font/google";
import { spa } from "@/data/content";
import "./globals.css";

const body = Mulish({ variable: "--font-body", subsets: ["latin", "vietnamese"] });
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: `${spa.name} — Massage và chăm sóc da`,
  description: `${spa.name}: liệu trình, giá và đặt lịch trực tuyến.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
