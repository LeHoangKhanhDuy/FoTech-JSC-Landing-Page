import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: "Liên hệ", description: "Gửi yêu cầu báo giá hoặc gọi cho chúng tôi." };

export default function ContactPage() {
  return <Contact heading="h1" />;
}
