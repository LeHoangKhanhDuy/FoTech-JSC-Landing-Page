"use client";

import { BusFrontIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, telHref } from "@/data/content";

const NAV = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/tuyen-xe", label: "Tuyến xe" },
  { href: "/loai-xe", label: "Loại xe" },
  { href: "/lien-he", label: "Liên hệ" },
] as const;

export default function Header() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 md:gap-x-6">
        <Link className="flex items-center gap-2 font-bold text-primary min-[360px]:text-lg" href="/">
          <BusFrontIcon aria-hidden="true" />
          {company.name}
        </Link>
        <a className="flex items-center gap-2 rounded-full bg-secondary px-2.5 py-2 text-sm font-bold min-[360px]:px-4 min-[360px]:text-base text-secondary-foreground md:order-last" href={telHref} aria-label={`Gọi tổng đài ${company.phone}`}>
          <PhoneIcon className="size-4 max-[359px]:hidden" aria-hidden="true" />
          {company.phone}
        </a>
        <nav className="flex w-full gap-4 overflow-x-auto min-[360px]:gap-6 py-1 text-sm font-medium whitespace-nowrap md:w-auto">
          {NAV.map(({ href, label }) => (
            <Link key={href} className="hover:text-primary aria-[current=page]:font-bold aria-[current=page]:text-primary" href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
