import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, CircleCheck } from "lucide-react";
import CorporateNavbar from "@/components/layout/CorporateNavbar";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/modules/cta/components/CtaSection";
import FoSalesFooter from "@/modules/fosales/components/FoSalesFooter";
import FoSalesPricing from "@/modules/fosales/components/FoSalesPricing";
import {
  features,
  salesFaq,
  shortcuts,
  workflow,
} from "@/modules/fosales/data/content";
import PosMockup from "@/modules/fosales/components/PosMockup";

const ContactModal = lazy(
  () => import("@/modules/contact/components/ContactModal"),
);
const container = "mx-auto max-w-7xl px-5 sm:px-8";
const section = "py-16 sm:py-24";
const action =
  "inline-flex min-h-12 cursor-pointer sm:min-h-14 items-center justify-center gap-3 rounded-2xl px-6 text-sm font-bold motion-safe:transition motion-safe:hover:-translate-y-0.5";

function Heading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal className="mb-10 text-center">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-700">
        {label}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
    </Reveal>
  );
}

export default function FoSalesHomePage() {
  const [contact, setContact] = useState<{
    type: "demo" | "consulting";
    planName?: string;
  } | null>(null);
  const openDemo = () => setContact({ type: "demo" });
  const consultationMessage = contact?.planName
    ? `Gói ${contact.planName} · Để lại thông tin để nhận báo giá chi tiết.`
    : "Đội ngũ FoSales sẽ liên hệ để giải đáp thắc mắc của bạn.";
  const openConsultation = (planName?: string) =>
    setContact({ type: "consulting", planName });

  return (
    <div className="bg-white text-slate-950 [--faq-accent:#C34B05] selection:bg-orange-200 selection:text-orange-950">
      <CorporateNavbar />
      <main>
        <section
          id="hero"
          className="grid min-h-[100svh] items-center bg-[radial-gradient(ellipse_at_85%_48%,#ffdcc1,transparent_52%),linear-gradient(#fff5ea,#fffbf7_75%,white)] pt-28 pb-16 sm:pt-36 lg:pb-24"
        >
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-8 lg:px-10">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-extrabold uppercase tracking-[.12em] text-orange-800">
                FoSales | POS ngay trên web
              </div>
              <h1 className="mt-5 text-[clamp(1.875rem,9vw,3.75rem)] leading-[1.12] font-black tracking-[-.045em] lg:text-[clamp(2.75rem,4.4vw,4rem)]">
                Bán hàng tại quầy,
                <br />
                <span className="text-[#EC5F0A]">thanh toán gọn lẹ</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                FoSales giúp thu ngân quét mã vạch, xử lý nhiều hóa đơn cùng lúc
                và nhận thanh toán bằng tiền mặt, chuyển khoản QR, thẻ hoặc ví
                điện tử.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:max-xl:[&>*]:gap-2 lg:max-xl:[&>*]:px-4 lg:max-xl:[&>*]:text-[13px]">
                <button
                  onClick={openDemo}
                  className={`${action} bg-[#EC5F0A] text-white shadow-lg shadow-orange-600/20 hover:bg-orange-700`}
                >
                  Đặt lịch demo FoSales <ArrowRight size={18} />
                </button>
                <Link
                  to="#features"
                  className={`${action} border border-orange-200 bg-white text-orange-800 hover:bg-orange-50`}
                >
                  Khám phá tính năng <ChevronDown size={18} />
                </Link>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-xs sm:gap-x-5 sm:text-sm font-medium text-slate-700">
                {["Tự lưu nháp", "Cảnh báo tồn kho", "Hỗ trợ phím tắt"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-1.5">
                      <CircleCheck size={16} className="text-[#EC5F0A]" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <PosMockup />
          </div>
        </section>

        <section id="features" className={`${container} ${section}`}>
          <Heading
            label="Tính năng của FoSales"
            title="Mọi thao tác trên một màn hình bán hàng"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, detail }, i) => (
              <Reveal
                key={title}
                delay={(i % 3) * 0.07}
                className="rounded-3xl border border-orange-100 bg-[#fffcf9] p-6 sm:p-8"
              >
                <Icon className="size-12 rounded-2xl bg-orange-100 p-3 text-[#D95100]" />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{detail}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="workflow" className={`${section} bg-orange-50/75`}>
          <div className={container}>
            <Heading
              label="Quy trình tại quầy"
              title="Một đơn hàng từ lúc mở đến khi trả tiền thừa"
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map(({ title, detail, label, value }, i) => (
                <li key={title}>
                  <Reveal
                    delay={i * 0.065}
                    className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm shadow-orange-900/10"
                  >
                    <span className="text-sm font-extrabold text-orange-700">
                      Bước 0{i + 1}
                    </span>
                    <h3 className="mt-3 text-xl font-bold">{title}</h3>
                    <p className="mt-2 mb-6 leading-6 text-slate-600">
                      {detail}
                    </p>
                    <div className="mt-auto flex flex-wrap justify-between gap-2 border-t border-dashed border-orange-200 pt-5 text-sm">
                      <span>{label}</span>
                      <strong className="text-orange-700">{value}</strong>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="shortcuts" className={`${container} ${section}`}>
          <Reveal className="grid items-center gap-8 rounded-[2rem] bg-[#402013] p-6 text-white sm:p-10 lg:grid-cols-[.75fr_1fr] lg:p-14">
            <div>

              <h2 className="text-3xl font-extrabold">Phím tắt cho thu ngân</h2>
              <p className="mt-3 text-orange-100">
                {" "}
                Dùng trên màn hình Bán hàng
              </p>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
              {shortcuts.map(([keys, label], i) => (
                <Reveal
                  key={keys}
                  delay={i * 0.06}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 p-4 text-sm font-medium"
                >
                  <dt>{label}</dt>
                  <dd className="flex gap-1">
                    {keys.split(" ").map((key) => (
                      <kbd
                        key={key}
                        className="min-w-8 rounded-lg border-b-4 border-orange-200 bg-white p-1.5 text-center font-bold text-orange-900"
                      >
                        {key}
                      </kbd>
                    ))}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </Reveal>
        </section>

        <FoSalesPricing onConsult={openConsultation} />
        <CtaSection items={salesFaq} onContact={() => openConsultation()} />

        <section className="bg-orange-50 px-5 py-16 text-center">
          <Reveal>
            <h2 className="text-3xl font-black tracking-tight text-balance sm:text-4xl">
              Xem FoSales xử lý một ca bán hàng
            </h2>
            <button
              onClick={openDemo}
              className={`${action} mt-7 bg-[#EC5F0A] text-white hover:bg-orange-700`}
            >
              Đặt lịch demo FoSales <ArrowRight size={18} />
            </button>
          </Reveal>
        </section>
      </main>
      <FoSalesFooter onDemo={openDemo} onConsult={() => openConsultation()} />
      {contact && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen
            onClose={() => setContact(null)}
            type={contact.type}
            defaultProductId="fosales"
            planName={contact.planName}
            title={
              contact.type === "consulting" ? "Nhận tư vấn FoSales" : undefined
            }
            subtitle={
              contact.type === "consulting" ? consultationMessage : undefined
            }
          />
        </Suspense>
      )}
    </div>
  );
}
