import type { Metadata } from "next";
import About from "@/components/About";
import PageHeader from "@/components/PageHeader";
import Testimonials from "@/components/Testimonials";
import { content } from "@/data/content";

export const metadata: Metadata = { title: "Giới thiệu", description: content.about.text };

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`Về ${content.company}`} lead="Chúng tôi là ai, làm việc thế nào và cam kết điều gì." />
      <About />
      <div className="border-t">
        <Testimonials />
      </div>
    </>
  );
}
