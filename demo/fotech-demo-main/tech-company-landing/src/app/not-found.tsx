import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="wrap section-y">
      <h1 className="text-4xl text-brand-dark">Không tìm thấy trang này</h1>
      <p className="mt-3 text-lg text-muted-foreground">Đường dẫn có thể đã đổi hoặc bị gõ sai.</p>
      <Link className={cn(buttonVariants({ size: "xl" }), "mt-8")} href="/">Về trang chủ</Link>
    </div>
  );
}
