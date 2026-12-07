import ServiceList from "./ServiceList";
import Section from "./Section";

export default function Services() {
  return (
    <Section id="services" title="Dịch vụ" alt>
      <div className="mt-10">
        <ServiceList />
      </div>
    </Section>
  );
}
