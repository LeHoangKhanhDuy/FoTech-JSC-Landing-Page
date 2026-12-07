"use client";

import { MenuIcon, PhoneIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { clinic, telHref } from "@/data/content";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/bang-gia", label: "Bảng giá" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="wrap flex min-h-18 flex-wrap items-center justify-between gap-x-4">
        <Link className="text-xl font-bold text-primary" href="/">{clinic.name}</Link>
        <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <MenuIcon className="size-6" />
        </Button>
        <nav
          className={cn("basis-full flex-col items-start gap-4 py-4 lg:flex lg:basis-auto lg:flex-row lg:items-center lg:gap-7 lg:py-0", open ? "flex" : "hidden")}
          onClick={() => setOpen(false)}
        >
          {NAV.map(({ href, label }) => (
            <Link key={href} className="font-medium hover:underline aria-[current=page]:font-bold aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:underline-offset-8" href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <a className="flex items-center gap-2 font-bold text-primary" href={telHref}>
            <PhoneIcon className="size-4" aria-hidden="true" />
            {clinic.phone}
          </a>
          <Link className={cn(buttonVariants({ size: "lg" }), "h-10 bg-cta px-4 text-white hover:bg-cta/90")} href="/dat-lich">
            Đặt lịch khám
          </Link>
        </nav>
      </div>
    </header>
  );
}
