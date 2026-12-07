import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { company } from "@/data/content";

export const metadata: Metadata = { title: "Loại xe", description: "Limousine giường phòng, giường nằm và ghế ngồi." };

export default function FleetPage() {
  return (
    <>
      <PageHeader title="Loại xe" lead="Chọn loại xe hợp với quãng đường và giờ đi của bạn." />
      <div className="wrap section-y grid gap-12">
        {company.fleet.map(({ title, text, image }) => {
          const routes = company.routes.filter((route) => route.vehicle === title);
          return (
            <article key={title} className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
              <Image src={image.src} alt={image.alt} width={900} height={600} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-3/2 w-full rounded-xl object-cover" />
              <div>
                <h2>{title}</h2>
                <p className="mt-3 text-lg">{text}</p>
                {routes.length > 0 && (
                  <>
                    <h3 className="mt-6">Tuyến đang dùng loại xe này</h3>
                    <ul className="mt-2 space-y-1">
                      {routes.map(({ slug, from, to }) => (
                        <li key={slug}>
                          <Link className="text-primary underline underline-offset-4" href={`/tuyen-xe/${slug}`}>{from} đi {to}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
