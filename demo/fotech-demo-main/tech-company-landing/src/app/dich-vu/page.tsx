import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";

export const metadata: Metadata = { title: "Dịch vụ", description: "Website, ứng dụng, phần mềm quản lý, hạ tầng, marketing và tư vấn chuyển đổi số." };

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Dịch vụ" lead="Chọn một dịch vụ để xem chúng tôi làm những gì và bạn nhận được gì." />
      <div className="wrap section-y">
        <ServiceList />
      </div>
    </>
  );
}
