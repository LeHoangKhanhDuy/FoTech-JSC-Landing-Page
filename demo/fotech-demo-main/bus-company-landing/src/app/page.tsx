import BannerSlider from "@/components/BannerSlider";
import Booking from "@/components/Booking";
import Faq from "@/components/Faq";
import Fleet from "@/components/Fleet";
import Steps from "@/components/Steps";

export default function Home() {
  return (
    <>
      <BannerSlider />
      <Booking />
      <Fleet />
      <Steps />
      <Faq />
    </>
  );
}
