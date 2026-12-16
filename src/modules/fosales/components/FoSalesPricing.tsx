import { useState } from "react";
import { ArrowRight, Check, Store, Building2, Coffee } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const annualDiscount = 20;
const currency = new Intl.NumberFormat("vi-VN");

const plans = [
  {
    name: "Khởi Nghiệp",
    tier: "Basic",
    icon: Store,
    monthlyMin: 120_000,
    monthlyMax: 180_000,
    audience: "Quán nhỏ, xe đẩy, tiệm tạp hóa và shop online mới mở.",
    features: [
      "Bán hàng và in hóa đơn",
      "Quản lý 1 chi nhánh",
      "Tối đa 2–3 tài khoản nhân viên",
      "Báo cáo doanh thu hằng ngày",
    ],
  },
  {
    name: "Tiêu Chuẩn",
    tier: "Pro",
    icon: Coffee,
    monthlyMin: 250_000,
    monthlyMax: 350_000,
    audience: "Quán cà phê, nhà hàng vừa và cửa hàng bán lẻ có kho.",
    features: [
      "Toàn bộ tính năng gói Basic",
      "Quản lý kho và định lượng nguyên liệu",
      "Phân quyền nhân viên",
      "Quản lý công nợ",
      "Tích điểm khách hàng",
    ],
  },
  {
    name: "Chuỗi / Mở Rộng",
    icon: Building2,
    monthlyMin: 450_000,
    monthlyMax: 700_000,
    openEnded: true,
    audience: "Doanh nghiệp nhỏ và mô hình kinh doanh từ 2 chi nhánh.",
    features: [
      "Quản lý tập trung nhiều chi nhánh",
      "Điều chuyển kho giữa các cơ sở",
      "Báo cáo lãi lỗ chi tiết",
      "Kết nối dịch vụ giao hàng và hóa đơn điện tử qua API",
    ],
  },
];

function formatRange({ monthlyMin, monthlyMax, openEnded }: (typeof plans)[number], months: number, discount = 0) {
  const amount = (monthly: number) => currency.format(Math.round(monthly * months * (100 - discount) / 100));
  return `${amount(monthlyMin)} – ${amount(monthlyMax)}đ${openEnded ? "+" : ""}`;
}

export default function FoSalesPricing({ onConsult }: { onConsult: (name: string) => void }) {
  const [annual, setAnnual] = useState(true);
  const period = annual ? "năm" : "tháng";
  const toggleClass = "cursor-pointer rounded-full px-3 py-2 text-xs font-bold text-slate-600 transition-colors hover:text-orange-700 aria-pressed:bg-orange-100 aria-pressed:text-orange-900 sm:px-5";

  return (
    <section id="pricing" className="bg-orange-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-700">Bảng giá FoSales</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-balance sm:text-4xl">Chọn gói cho cửa hàng của bạn</h2>
          <p className="mt-3 text-slate-600">Giá tham khảo theo {period}, tính bằng VNĐ.</p>
          <div role="group" aria-label="Chu kỳ thanh toán" className="mt-6 inline-flex rounded-full border border-white bg-white/90 p-1.5 shadow-lg shadow-orange-900/10">
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)} className={toggleClass}>
              Theo năm <span className="ml-1 rounded-full bg-orange-700 px-2 py-1 text-[10px] text-white">Tiết kiệm {annualDiscount}%</span>
            </button>
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)} className={toggleClass}>
              Theo tháng
            </button>
          </div>
        </Reveal>
        <div className="mx-auto grid max-w-lg gap-5 lg:max-w-none lg:grid-cols-3">
          {plans.map((plan, index) => {
            const { name, tier, audience, features, icon: Icon } = plan;
            return (
              <Reveal key={name} delay={index * 0.08}
                className={`flex flex-col rounded-3xl border bg-white p-5 sm:p-7 lg:px-5 xl:px-8 ${tier === "Pro" ? "border-[#EC5F0A] shadow-xl shadow-orange-600/10" : "border-orange-100"}`}>
                <div className="flex items-center gap-2">
                  <Icon className="size-10 shrink-0 rounded-xl bg-orange-100 p-2.5 text-orange-700" />
                  <h3 className="text-lg font-bold sm:text-xl">{name}</h3>
                  {tier && <span className="rounded-full bg-orange-50 px-2 py-1 text-xs font-bold text-orange-800">{tier}</span>}
                </div>
                <p className="mt-4 min-h-12 text-sm leading-6 text-slate-600">{audience}</p>
                <div className="my-5 @container" aria-live="polite" aria-atomic="true">
                  <p className="flex items-baseline gap-1 whitespace-nowrap font-black tracking-tight text-orange-700">
                    <span className={annual ? "text-[min(6.9cqw,1.625rem)]" : "text-[min(7.8cqw,1.75rem)]"}>
                      {annual ? formatRange(plan, 12, annualDiscount) : formatRange(plan, 1)}
                    </span>
                    <span className="text-xs font-semibold">/{period}</span>
                  </p>
                  <div className="mt-1 flex min-h-6 items-center gap-2 text-xs text-slate-500">
                    {annual ? (
                      <>
                        <s>{formatRange(plan, 12)}</s>
                        <span className="rounded-full bg-orange-100 px-2 py-1 font-bold text-orange-800">−{annualDiscount}%</span>
                      </>
                    ) : (
                      <span>Tiết kiệm {annualDiscount}% khi thanh toán theo năm</span>
                    )}
                  </div>
                </div>
                <ul className="mb-7 space-y-3 border-t border-orange-100 pt-5 text-sm leading-6 text-slate-700">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-[#EC5F0A]" />{feature}</li>
                  ))}
                </ul>
                <button type="button" onClick={() => onConsult(`${name} (theo ${period})`)} aria-label={`Nhận tư vấn gói ${name}`}
                  className={`mt-auto inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border text-sm font-bold transition-colors ${tier === "Pro" ? "border-orange-700 bg-orange-700 text-white hover:bg-orange-800" : "border-orange-200 text-orange-800 hover:bg-orange-50"}`}>
                  Nhận tư vấn <ArrowRight size={16} />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
