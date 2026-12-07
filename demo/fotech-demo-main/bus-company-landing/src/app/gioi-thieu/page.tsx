import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Steps from "@/components/Steps";
import { company } from "@/data/content";

export const metadata: Metadata = { title: "Giới thiệu", description: `Về ${company.name}.` };

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`Về ${company.name}`} lead="Vận chuyển hành khách đường dài từ TP. Hồ Chí Minh đi các tỉnh." />
      <div className="wrap section-y grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <h2>Điều chúng tôi cố làm đúng</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-lg marker:text-primary">
            <li>Giờ chạy và giá vé công bố rõ trước khi đặt</li>
            <li>Gọi lại xác nhận chỗ và điểm đón</li>
            <li>Có tổng đài hỗ trợ khi bạn cần đổi chuyến</li>
          </ul>
        </div>
        <Image src={`${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/seats.jpg`} alt="Hàng ghế bọc nỉ trên xe khách" width={900} height={600} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-3/2 w-full rounded-xl object-cover" />
      </div>
      <div className="bg-muted">
        <Steps />
      </div>
    </>
  );
}
