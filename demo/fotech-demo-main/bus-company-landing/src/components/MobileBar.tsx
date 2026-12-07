"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { telHref } from "@/data/content";
import { cn } from "@/lib/utils";

/** Thanh gọi / đặt vé luôn nằm dưới đáy màn hình điện thoại. */
export default function MobileBar() {
  // trang một tuyến đã có sẵn danh sách chuyến, không đưa khách về trang chủ
  const onRoute = usePathname().startsWith("/tuyen-xe/");

  return (
    <nav aria-label="Gọi và đặt vé" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t bg-background p-3 md:hidden">
      <a className={cn(buttonVariants({ variant: "outline" }), "h-11 border-primary text-base text-primary")} href={telHref}>Gọi ngay</a>
      <Link className={cn(buttonVariants(), "h-11 text-base")} href={onRoute ? "#results" : "/#booking"}>Đặt vé</Link>
    </nav>
  );
}
