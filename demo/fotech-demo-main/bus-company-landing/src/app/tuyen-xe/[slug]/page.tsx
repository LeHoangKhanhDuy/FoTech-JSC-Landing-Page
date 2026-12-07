import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Booking from "@/components/Booking";
import PageHeader from "@/components/PageHeader";
import Steps from "@/components/Steps";
import { company, duration, money } from "@/data/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return company.routes.map(({ slug }) => ({ slug }));
}

const find = async (params: PageProps<"/tuyen-xe/[slug]">["params"]) => {
  const { slug } = await params;
  const index = company.routes.findIndex((route) => route.slug === slug);
  return { index, route: company.routes[index] ?? notFound() };
};

export async function generateMetadata({ params }: PageProps<"/tuyen-xe/[slug]">): Promise<Metadata> {
  const { route } = await find(params);
  return { title: `Xe ${route.from} đi ${route.to}`, description: `${route.description} Giá vé ${money(route.price)}.` };
}

export default async function RoutePage({ params }: PageProps<"/tuyen-xe/[slug]">) {
  const { index, route } = await find(params);

  return (
    <>
      <PageHeader
        title={`Xe ${route.from} đi ${route.to}`}
        lead={`${route.description} Thời gian khoảng ${duration(route.minutes)}, giá vé ${money(route.price)}.`}
        parent={{ href: "/tuyen-xe", label: "Tất cả tuyến xe" }}
      />
      {/* mỗi tuyến có hai chiều trong `trips`, chiều đi đứng trước */}
      <Booking key={route.slug} initial={index * 2} single />
      <Steps />
    </>
  );
}
