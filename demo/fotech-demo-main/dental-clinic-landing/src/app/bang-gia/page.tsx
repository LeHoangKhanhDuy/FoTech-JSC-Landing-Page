import type { Metadata } from "next";
import Faq from "@/components/Faq";
import PageHeader from "@/components/PageHeader";
import PriceTable from "@/components/PriceTable";
import { clinic } from "@/data/content";

export const metadata: Metadata = { title: "Bảng giá", description: "Giá tham khảo các dịch vụ răng hàm mặt." };

export default function PricesPage() {
  return (
    <>
      <PageHeader title="Bảng giá tham khảo" lead="Chi phí cuối cùng được báo sau khi bác sĩ khám." />
      <div className="bg-muted pt-4 pb-16">
        <div className="wrap max-w-3xl">
          {clinic.priceGroups.map((group) => (
            <PriceTable key={group.name} {...group} />
          ))}
        </div>
      </div>
      <Faq />
    </>
  );
}
