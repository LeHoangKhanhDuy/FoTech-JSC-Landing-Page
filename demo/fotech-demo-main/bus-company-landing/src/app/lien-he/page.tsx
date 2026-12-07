import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { company, telHref } from "@/data/content";

export const metadata: Metadata = { title: "Liên hệ", description: `Tổng đài và văn phòng của ${company.name}.` };

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Liên hệ" lead="Cần đổi chuyến hoặc hỏi về gửi hàng, thuê xe? Gọi tổng đài là nhanh nhất." />
      <div className="wrap section-y grid items-start gap-10 md:grid-cols-2">
        <div>
          <a className="text-4xl font-bold text-primary" href={telHref}>{company.phone}</a>
          <dl className="mt-6 space-y-1">
            {company.hours.map(({ days, time }) => (
              <div key={days} className="flex gap-2">
                <dt className="text-muted-foreground">{days}:</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-8">Văn phòng</h2>
          <ul className="mt-4 space-y-4">
            {company.offices.map(({ name, address }) => (
              <li key={name} className="border-t pt-4">
                <p className="font-bold">{name}</p>
                <p className="text-muted-foreground">{address}</p>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
