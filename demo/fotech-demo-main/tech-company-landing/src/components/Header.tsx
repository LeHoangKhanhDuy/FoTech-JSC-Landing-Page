"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

const NAV = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/quy-trinh", label: "Quy trình" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="wrap flex min-h-17 flex-wrap items-center justify-between">
        <Logo />
        <Button variant="ghost" size="icon-lg" className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <MenuIcon className="size-6" />
        </Button>
        <nav
          className={`${open ? "flex max-md:motion-safe:animate-in max-md:fade-in max-md:slide-in-from-top-2" : "hidden"} basis-full flex-col items-start gap-4 pt-4 pb-5 md:flex md:basis-auto md:flex-row md:items-center md:gap-7 md:py-0`}
          onClick={() => setOpen(false)}
        >
          {NAV.map(({ href, label }) => (
            <Link key={href} className="font-medium hover:text-primary aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:underline-offset-8" href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <Link className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")} href="/lien-he">Liên hệ</Link>
        </nav>
      </div>
    </header>
  );
}
