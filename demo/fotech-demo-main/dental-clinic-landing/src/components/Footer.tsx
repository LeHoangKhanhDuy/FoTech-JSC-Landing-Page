import Link from "next/link";
import { clinic, telHref } from "@/data/content";

export default function Footer() {
  const link = "hover:text-primary hover:underline";

  return (
    <footer className="border-t bg-muted pt-12 pb-24 text-sm text-muted-foreground md:pb-8">
      <div className="wrap grid gap-8 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold text-primary">{clinic.name}</p>
          <p className="mt-2">{clinic.address}</p>
          <p><a className={link} href={telHref}>{clinic.phone}</a></p>
          {clinic.hours.map(({ days, time }) => (
            <p key={days}>{days}: {time}</p>
          ))}
        </div>
        <nav aria-label="Dịch vụ">
          <p className="mb-2 font-bold text-foreground">Dịch vụ</p>
          <ul className="space-y-1">
            {clinic.services.map(({ slug, title }) => (
              <li key={slug}><Link className={link} href={`/dich-vu/${slug}`}>{title}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Phòng khám">
          <p className="mb-2 font-bold text-foreground">Phòng khám</p>
          <ul className="space-y-1">
            <li><Link className={link} href="/gioi-thieu">Giới thiệu</Link></li>
            <li><Link className={link} href="/bang-gia">Bảng giá</Link></li>
            <li><Link className={link} href="/dat-lich">Đặt lịch</Link></li>
          </ul>
        </nav>
      </div>
      <p className="wrap mt-8 border-t pt-5">© {new Date().getFullYear()} {clinic.name}. Nội dung mẫu để demo, không thay cho tư vấn của bác sĩ.</p>
    </footer>
  );
}
