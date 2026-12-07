import { clinic } from "@/data/content";
import BannerSlider from "./BannerSlider";

export default function Hero() {
  const { hours, address } = clinic;

  return (
    <>
      <BannerSlider />
      <div className="bg-primary text-white">
        <dl className="wrap grid gap-4 py-5 sm:grid-cols-3">
          {hours.map(({ days, time }) => (
            <div key={days}>
              <dt className="text-sm text-white/75">{days}</dt>
              <dd className="font-bold">{time}</dd>
            </div>
          ))}
          <div>
            <dt className="text-sm text-white/75">Địa chỉ</dt>
            <dd className="font-bold">{address}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}
