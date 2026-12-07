import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { company, duration, money } from "@/data/content";

export const metadata: Metadata = { title: "Tuyến xe", description: "Giờ chạy, thời gian đi và giá vé các tuyến xe khách." };

export default function RoutesPage() {
  return (
    <>
      <PageHeader title="Tuyến xe" lead="Mỗi tuyến chạy cả hai chiều, cùng giờ và giá." />
      <ul className="wrap section-y grid gap-6">
        {company.routes.map(({ slug, from, to, image, price, minutes, times, vehicle }) => (
          <li key={slug}>
            <Link className="group grid overflow-hidden rounded-xl border hover:shadow-lg md:grid-cols-[18rem_1fr_auto]" href={`/tuyen-xe/${slug}`}>
              <div className="relative h-44 md:h-auto">
                <Image src={image.src} alt="" fill sizes="(min-width: 768px) 288px, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h2 className="text-xl group-hover:text-primary md:text-2xl">{from} đi {to}</h2>
                <p className="mt-1 text-muted-foreground">{vehicle}, khoảng {duration(minutes)}</p>
                <p className="mt-3 tabular-nums">Giờ xuất bến: {times.join(", ")}</p>
              </div>
              <p className="self-center px-5 pb-5 text-2xl font-bold text-primary tabular-nums md:pb-0">{money(price)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
