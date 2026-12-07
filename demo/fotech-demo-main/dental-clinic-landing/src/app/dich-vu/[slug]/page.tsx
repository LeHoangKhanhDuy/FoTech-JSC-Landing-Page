import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PriceTable from "@/components/PriceTable";
import { buttonVariants } from "@/components/ui/button";
import { clinic } from "@/data/content";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return clinic.services.map(({ slug }) => ({ slug }));
}

const find = async (params: PageProps<"/dich-vu/[slug]">["params"]) => {
  const { slug } = await params;
  return clinic.services.find((service) => service.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/dich-vu/[slug]">): Promise<Metadata> {
  const { title, text } = await find(params);
  return { title, description: text };
}

export default async function ServicePage({ params }: PageProps<"/dich-vu/[slug]">) {
  const { title, text, intro, signs, stages, prices, image } = await find(params);
  const items = clinic.priceGroups.flatMap((group) => group.items).filter((item) => prices.includes(item.name));

  return (
    <>
      <PageHeader title={title} lead={text} parent={{ href: "/dich-vu", label: "Tất cả dịch vụ" }} />
      <div className="wrap section-y grid items-start gap-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
        <div>
          <p className="text-xl">{intro}</p>
          <h2 className="mt-10">Nên đi khám khi</h2>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-lg marker:text-primary">
            {signs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2 className="mt-10">Các bước thường gặp</h2>
          <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-lg marker:font-bold marker:text-primary">
            {stages.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted-foreground">Thông tin chung để tham khảo. Chỉ định cụ thể do bác sĩ đưa ra sau khi khám.</p>
        </div>
        <aside>
          <Image src={image.src} alt={image.alt} width={800} height={600} preload sizes="(min-width: 768px) 42vw, 100vw" className="h-auto w-full rounded-xl" />
          <div className="mt-4 rounded-xl bg-muted p-4 [&>table]:mt-0">
            <PriceTable name="Giá tham khảo" items={items} />
            <Link className={cn(buttonVariants(), "mt-4 h-12 w-full bg-cta text-base text-white hover:bg-cta/90")} href="/dat-lich">
              Đặt lịch khám
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
