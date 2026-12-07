import BannerSlider from "./BannerSlider";
import Schedule from "./Schedule";

export default function Hero() {
  return (
    <>
      <BannerSlider />
      <section className="section-y bg-brand-dark text-white">
        <div className="wrap">
          <Schedule />
        </div>
      </section>
    </>
  );
}
