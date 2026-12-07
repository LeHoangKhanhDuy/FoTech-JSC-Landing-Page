import { clinic, telHref } from "@/data/content";
import BookingForm from "./BookingForm";

export default function Booking({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section id="booking" className="section-y bg-primary text-white">
      <div className="wrap grid items-start gap-10 md:grid-cols-2">
        <div>
          <Heading className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight tracking-tight text-white">Đặt lịch khám</Heading>
          <p className="mt-4 text-lg text-white/85">Phòng khám sẽ gọi lại để xác nhận giờ hẹn.</p>
          <p className="mt-8 text-white/85">Đau nhiều, sưng hoặc chảy máu không cầm? Đừng chờ phản hồi, hãy gọi ngay hoặc đến cơ sở y tế gần nhất.</p>
          <a className="mt-3 inline-block text-3xl font-bold underline underline-offset-4" href={telHref}>{clinic.phone}</a>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
