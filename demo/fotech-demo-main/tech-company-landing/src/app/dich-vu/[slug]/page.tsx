import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";
import { buttonVariants } from "@/components/ui/button";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return content.services.map(({ slug }) => ({ slug }));
}

const find = async (params: PageProps<"/dich-vu/[slug]">["params"]) => {
  const { slug } = await params;
  return content.services.find((service) => service.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/dich-vu/[slug]">): Promise<Metadata> {
  const { title, text } = await find(params);
  return { title, description: text };
}

export default async function ServicePage({ params }: PageProps<"/dich-vu/[slug]">) {
  const { slug, title, text, intro, includes, image } = await find(params);

  return (
    <>
      <PageHeader title={title} lead={text} parent={{ href: "/dich-vu", label: "Tất cả dịch vụ" }} />
      <div className="wrap section-y grid items-start gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <p className="text-xl">{intro}</p>
          <h2 className="mt-10">Bao gồm</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-lg marker:text-primary">
            {includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className={cn(buttonVariants({ size: "xl" }), "mt-8")} href="/lien-he">Gửi yêu cầu báo giá</Link>
        </div>
        <Image src={image.src} alt={image.alt} width={800} height={500} preload sizes="(min-width: 768px) 45vw, 100vw" className="h-auto w-full rounded-md" />
      </div>
      <section className="section-y bg-muted">
        <div className="wrap">
          <h2 className="mb-8">Dịch vụ khác</h2>
          <ServiceList exclude={slug} />
        </div>
      </section>
    </>
  );
}
