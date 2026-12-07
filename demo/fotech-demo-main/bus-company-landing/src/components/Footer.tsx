import Link from "next/link";
import { company, telHref } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-foreground pt-14 pb-24 text-white md:pb-8">
      <div className="wrap">
        <ul className="grid gap-6 sm:grid-cols-3">
          {company.offices.map(({ name, address }) => (
            <li key={name}>
              <p className="font-bold">{name}</p>
              <p>{address}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
          {company.hours.map(({ days, time }) => (
            <div key={days} className="flex gap-2">
              <dt className="text-white/75">{days}:</dt>
              <dd>{time}</dd>
            </div>
          ))}
        </dl>
        <a className="mt-6 inline-block text-3xl font-bold" href={telHref}>{company.phone}</a>
        <nav aria-label="Liên kết cuối trang" className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {company.routes.map(({ slug, to }) => (
            <Link key={slug} className="hover:underline" href={`/tuyen-xe/${slug}`}>Xe đi {to}</Link>
          ))}
          <Link className="hover:underline" href="/gioi-thieu">Giới thiệu</Link>
          <Link className="hover:underline" href="/lien-he">Liên hệ</Link>
        </nav>
        <p className="mt-8 border-t border-white/20 pt-5 text-sm text-white/75">© {new Date().getFullYear()} {company.name}. Nội dung mẫu để demo.</p>
        <p className="mt-2 text-xs text-white/60">
          Ảnh CC BY:{" "}
          {company.credits.map(({ label, author, href }) => (
            <a key={href} className="mr-3 underline" href={href}>{label} ({author})</a>
          ))}
        </p>
      </div>
    </footer>
  );
}
