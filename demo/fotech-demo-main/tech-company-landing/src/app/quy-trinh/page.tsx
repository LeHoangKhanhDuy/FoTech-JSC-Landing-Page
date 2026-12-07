import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Schedule from "@/components/Schedule";
import { buttonVariants } from "@/components/ui/button";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Quy trình", description: "Một dự án website đi qua bốn bước và bạn nhận được gì ở mỗi bước." };

export default function ProcessPage() {
  return (
    <>
      <PageHeader title="Quy trình làm việc" lead="Bốn bước, mỗi bước kết thúc bằng một thứ cụ thể để bạn xem và duyệt." />
      <section className="section-y bg-brand-dark text-white">
        <div className="wrap">
          <Schedule />
        </div>
      </section>
      <div className="wrap section-y">
        <h2>Bạn nhận được gì ở mỗi bước</h2>
        <dl className="mt-8">
          {content.process.map(({ title, deliverable }) => (
            <div key={title} className="grid gap-1 border-t py-5 md:grid-cols-[20rem_1fr]">
              <dt className="font-bold text-primary">{title}</dt>
              <dd className="text-lg">{deliverable}</dd>
            </div>
          ))}
        </dl>
        <Link className={cn(buttonVariants({ size: "xl" }), "mt-8")} href="/lien-he">Gửi yêu cầu báo giá</Link>
      </div>
    </>
  );
}
