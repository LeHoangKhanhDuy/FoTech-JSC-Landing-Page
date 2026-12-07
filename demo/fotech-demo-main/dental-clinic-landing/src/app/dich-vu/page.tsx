import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";

export const metadata: Metadata = { title: "Dịch vụ", description: "Niềng răng, implant, nhổ răng khôn và điều trị tổng quát." };

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Dịch vụ" lead="Chọn dịch vụ để xem khi nào nên khám, các bước điều trị và giá tham khảo." />
      <div className="wrap section-y">
        <ServiceList />
      </div>
    </>
  );
}
