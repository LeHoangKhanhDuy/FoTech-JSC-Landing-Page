import Link from "next/link";
import { content } from "@/data/content";
import Logo from "./Logo";

export default function Footer() {
  const { contact, services } = content;
  const link = "hover:text-white hover:underline";

  return (
    <footer className="border-t border-white/20 bg-brand-dark pt-14 pb-8 text-sm text-white/70">
      <div className="wrap grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-4">{contact.address}</p>
          <p><a className={link} href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></p>
          <p><a className={link} href={`mailto:${contact.email}`}>{contact.email}</a></p>
        </div>
        <nav aria-label="Dịch vụ">
          <p className="mb-3 font-bold text-white">Dịch vụ</p>
          <ul className="space-y-1.5">
            {services.map(({ slug, title }) => (
              <li key={slug}><Link className={link} href={`/dich-vu/${slug}`}>{title}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Công ty">
          <p className="mb-3 font-bold text-white">Công ty</p>
          <ul className="space-y-1.5">
            <li><Link className={link} href="/gioi-thieu">Giới thiệu</Link></li>
            <li><Link className={link} href="/quy-trinh">Quy trình</Link></li>
            <li><Link className={link} href="/lien-he">Liên hệ</Link></li>
          </ul>
        </nav>
      </div>
      <p className="wrap mt-10 border-t border-white/20 pt-5">© {new Date().getFullYear()} {content.company}. Nội dung mẫu dùng để demo.</p>
    </footer>
  );
}
