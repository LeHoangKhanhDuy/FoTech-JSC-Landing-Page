import { content } from "@/data/content";
import ContactForm from "./ContactForm";

export default function Contact({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  const { contact } = content;
  const link = "underline underline-offset-4 hover:text-highlight";

  return (
    <section id="contact" className="section-y bg-brand-dark text-white">
      <div className="wrap grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <Heading className="text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] tracking-tight text-white">Kể về việc bạn cần làm</Heading>
          <p className="mt-4 text-lg text-white/80">Chúng tôi phản hồi trong vòng 1 ngày làm việc.</p>
          <address className="mt-10 space-y-2 not-italic">
            <p><a className={link} href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></p>
            <p><a className={link} href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p className="text-white/80">{contact.address}</p>
          </address>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
