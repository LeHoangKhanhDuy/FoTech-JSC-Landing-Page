import type { Metadata } from "next";
import Booking from "@/components/Booking";
import { clinic } from "@/data/content";

export const metadata: Metadata = { title: "Đặt lịch khám", description: `Đặt lịch khám tại ${clinic.name}.` };

export default function BookingPage() {
  return <Booking heading="h1" />;
}
