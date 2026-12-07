import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { telHref } from "@/data/content";
import { cn } from "@/lib/utils";

/** Thanh gọi / đặt lịch luôn nằm dưới đáy màn hình điện thoại. */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t bg-background p-3 md:hidden">
      <a className={cn(buttonVariants({ variant: "outline" }), "h-11 border-primary text-base text-primary")} href={telHref}>Gọi ngay</a>
      <Link className={cn(buttonVariants(), "h-11 bg-cta text-base text-white")} href="/dat-lich">Đặt lịch</Link>
    </div>
  );
}
