import { motion } from "framer-motion";
import { Check, ChevronDown, LayoutGrid, MousePointer2, Pause, Play, Plus, ScanBarcode, Search, UserRound } from "lucide-react";
import { demoOrder, usePosDemo } from "../hooks/usePosDemo";
import logo from "@/assets/fosales/FoSale_Logo.webp";

const drinks = [
  { name: "Cà phê sữa", price: 35000, color: "#78462c", base: "#d99358", bg: "bg-[#f8e8d9]" },
  { name: "Matcha latte", price: 45000, color: "#659345", base: "#c3d48c", bg: "bg-[#e9f1d9]" },
  { name: "Trà đào", price: 40000, color: "#f68b25", base: "#ffce68", bg: "bg-[#ffecd4]" },
  { name: "Latte dâu", price: 48000, color: "#df5362", base: "#ffb6ab", bg: "bg-[#fbe4e6]" },
  { name: "Bạc xỉu", price: 38000, color: "#a66235", base: "#f3cb96", bg: "bg-[#f8efdf]" },
  { name: "Khoai môn", price: 42000, color: "#8665ab", base: "#d7b5e9", bg: "bg-[#eee8f8]" },
];

function Drink({ color, base }: (typeof drinks)[number]) {
  return (
    <svg viewBox="0 0 90 90" className="h-full">
      <ellipse cx="47" cy="81" rx="23" ry="4" fill="#421804" opacity=".1" />
      <path d="m49 28 9-24" stroke="#49352b" strokeWidth="5" strokeLinecap="round" />
      <path d="M20 23h50l-6 51q-1 9-38 0Z" fill={base} />
      <path d="M20 23h50l-3 26Q55 41 46 49T23 45Z" fill={color} />
      <path d="m27 28 5 42m32-41-5 43" stroke="white" strokeWidth="4" opacity=".3" />
      <ellipse cx="45" cy="23" rx="26" ry="7" fill={color} stroke="#fff" strokeWidth="3" />
      <path d="m28 22 7-3 6 4-9 2zm17-2 11-1 4 5-9 1Z" fill="white" opacity=".5" />
      <circle cx="45" cy="50" r="12" fill="#fffaf0" />
      <path d="M40 55q-4-12 11-11-1 14-11 11" fill={color} />
    </svg>
  );
}

const order = drinks.slice(0, demoOrder.count);
const orderTotal = order.reduce((sum, drink) => sum + drink.price, 0) - demoOrder.discount;
const currency = new Intl.NumberFormat("vi-VN");
const money = (value: number) => currency.format(value) + "đ";

function Pointer({ delay }: { delay: number }) {
  return (
    <motion.span
      layoutId="fosales-pointer"
      transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
      className="pointer-events-none absolute top-1/2 left-1/2 z-10 size-[5cqw] @[480px]:size-[3.6cqw]"
    >
      <motion.span
        animate={{ opacity: [0, 0.6, 0], scale: [0.35, 1, 1.6] }}
        transition={{ delay, duration: 0.44 }}
        className="absolute -top-1/2 -left-1/2 size-full rounded-full bg-orange-400"
      />
      <motion.span
        animate={{ scale: [1, 0.74, 1] }}
        transition={{ delay, duration: 0.32 }}
        className="relative block size-full origin-top-left"
      >
        <MousePointer2 className="size-full fill-slate-900 text-white drop-shadow-md" />
      </motion.span>
    </motion.span>
  );
}

export default function PosMockup() {
  const { ref, step, paused, toggle, reducedMotion } = usePosDemo();
  const { target, count, discount } = step;
  const subtotal = order.slice(0, count).reduce((sum, drink) => sum + drink.price, 0);
  const total = subtotal - discount;
  const paid = target === "paid";
  const cash = 200000;
  const tapDelay = step.duration / 1000 - 0.2;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[760px] select-none rounded-[5%/8%] bg-white/65 p-[1.6%] shadow-[0_26px_70px_-25px_#c45c2560] ring-1 ring-white @container">
      <figure role="img" aria-label="FoSales mô phỏng chọn ba món, giảm 10.000 đồng và thanh toán thành công 110.000 đồng"
        className="relative overflow-hidden rounded-[4%/6%] bg-[#faf8f6] text-[2.9cqw] @[480px]:text-[1.8cqw] font-medium text-slate-800 ring-1 ring-orange-900/10">
        <div className="flex items-center gap-[2cqw] border-b border-orange-100 bg-white px-[2cqw] py-[1.6cqw]">
          <span className="flex items-center text-[3.6cqw] @[480px]:text-[2.5cqw] font-black tracking-tight text-[#D95100]">
            <img src={logo} alt="" className="size-[5cqw] object-contain" />FoSales
          </span>
          <span className="flex flex-1 items-center gap-[1cqw] rounded-[1cqw] bg-slate-100 p-[1.25cqw] text-slate-500">
            <Search className="size-[2cqw]" />Tìm theo tên, SKU hoặc mã vạch
            <ScanBarcode className="ml-auto size-[2.5cqw]" /> F2
          </span>
          <span className="hidden items-center gap-[1cqw] @[480px]:flex"><span className="size-[1.2cqw] rounded-full bg-emerald-500" /> Quầy 01 <ChevronDown className="size-[2cqw]" /></span>
        </div>
        <div className="grid @[480px]:grid-cols-[1.5fr_1fr]">
          <div className="p-[2cqw]">
            <div className="mb-[2cqw] flex items-center gap-[2cqw]">
              <span className="rounded-full bg-[#EC5F0A] px-[2cqw] py-[1cqw] text-white">Tất cả</span>
              Cà phê <span>Trà trái cây</span> Latte <LayoutGrid className="ml-auto size-[2.5cqw]" />
            </div>
            <div className="grid grid-cols-3 gap-[1.3cqw] @max-[480px]:[&>*:nth-child(n+4)]:hidden">
              {drinks.map((drink, index) => (
                <div key={drink.name} className={`rounded-[1.6cqw] bg-white p-[.8cqw] shadow-sm motion-safe:transition motion-safe:duration-300 ${target === index ? "scale-[1.04] ring-2 ring-[#EC5F0A]" : ""}`}>
                  <div className={`h-[18cqw] @[480px]:h-[14cqw] rounded-[1.1cqw] p-[.7cqw] ${drink.bg}`}><Drink {...drink} /></div>
                  <div className="mt-[1cqw] px-[.4cqw] font-bold">{drink.name}</div>
                  <div className="flex items-center justify-between px-[.4cqw] pb-[.6cqw] text-[#ce4e00]">
                    {money(drink.price)}
                    <span className="relative">
                      {index < count
                        ? <Check className="size-[3cqw] rounded-full bg-emerald-100 p-[.4cqw] text-emerald-700" />
                        : <Plus className="size-[3cqw] rounded-full bg-orange-100 p-[.3cqw]" />}
                      {target === index && <Pointer delay={tapDelay} />}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col border-l border-orange-100 bg-white p-[2cqw] @max-[480px]:px-[4cqw] @max-[480px]:pb-[4cqw]">
            <div className="flex items-center gap-[2cqw] border-b border-slate-100 text-slate-500">
              <span className="border-b-2 border-[#EC5F0A] py-[1.2cqw] font-bold text-[#CE4E00]">Hóa đơn 1</span>
              Hóa đơn 2 <Plus className="ml-auto size-[2.5cqw]" />
            </div>
            <div className="my-[2cqw] flex items-center gap-[1cqw] rounded-[1cqw] bg-orange-50 p-[1.3cqw]">
              <UserRound className="size-[2.4cqw] text-orange-600" /> Minh Anh <span className="ml-auto text-orange-800">Thành viên</span>
            </div>
            <div className="relative">
              {order.map(({ name, price }, index) => (
                <div key={name} className={`flex items-center gap-[1cqw] py-[1.2cqw] motion-safe:transition motion-safe:duration-300 ${index < count ? "" : "translate-x-3 opacity-0"}`}>
                  <span className="rounded bg-slate-100 px-[.6cqw]">1×</span>{name}<strong className="ml-auto">{money(price)}</strong>
                </div>
              ))}
              {!count && <span className="absolute inset-0 grid place-items-center text-slate-500">Chưa có sản phẩm</span>}
            </div>
            <div className="mt-auto space-y-[1.25cqw] border-t border-dashed border-slate-200 pt-[2cqw] tabular-nums">
              <div className="flex justify-between">Tạm tính <span>{money(subtotal)}</span></div>
              <div className="flex justify-between">Giảm giá
                <span className="relative text-emerald-700">
                  {discount ? "−" + money(discount) : "0đ"}
                  {target === "discount" && <Pointer delay={tapDelay} />}
                </span>
              </div>
              <div className="flex justify-between text-[3.5cqw] @[480px]:text-[2.3cqw] font-extrabold">
                Tổng cộng
                <motion.span key={total} initial={reducedMotion ? false : { y: 4, opacity: 0.5 }} animate={{ y: 0, opacity: 1 }} className="text-[#D95100]">
                  {money(total)}
                </motion.span>
              </div>
              <div className={`relative rounded-[1.25cqw] py-[1.6cqw] text-center @[480px]:text-[2cqw] font-bold text-white transition-colors ${count ? "bg-[#EC5F0A]" : "bg-slate-400"}`}>
                Thanh toán (F9)
                {target === "pay" && <Pointer delay={tapDelay} />}
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className={`absolute inset-0 z-20 grid place-items-center bg-slate-950/25 motion-safe:transition-opacity motion-safe:duration-300 ${paid ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <div className={`w-[76%] rounded-[4cqw] bg-white p-[5cqw] text-center shadow-xl motion-safe:transition-transform motion-safe:duration-300 @[480px]:w-[53%] ${paid ? "" : "scale-95"}`}>
            <Check className="mx-auto mb-[2cqw] size-[10cqw] rounded-full bg-emerald-100 p-[2cqw] text-emerald-700" />
            <p className="text-[4cqw] font-bold @[480px]:text-[3cqw]">Thanh toán thành công</p>
            <strong className="text-[6cqw] text-emerald-700 @[480px]:text-[4cqw]">{money(orderTotal)}</strong>
            <div className="mt-[2cqw] border-t border-dashed border-slate-200 pt-[2cqw] text-slate-600">Tiền mặt {money(cash)} · Trả lại {money(cash - orderTotal)}</div>
          </div>
        </div>
      </figure>
      <div aria-hidden="true" className="absolute -bottom-[4%] left-[6%] hidden items-center @[480px]:flex gap-[1.4cqw] rounded-[2cqw] bg-white px-[2cqw] py-[1.5cqw] text-[2cqw] font-bold shadow-lg">
        <Check className="size-[3.6cqw] rounded-full bg-emerald-500 p-[.6cqw] text-white" /> {paid ? "Đã thanh toán" : count ? "Đã lưu nháp" : "Hóa đơn mới"}
      </div>
      {!reducedMotion && (
        <button type="button" onClick={toggle} aria-label={paused ? "Tiếp tục mô phỏng" : "Tạm dừng mô phỏng"}
          className="absolute -right-1 -bottom-4 z-30 grid size-10 cursor-pointer place-items-center rounded-full bg-white text-orange-800 shadow-md ring-1 ring-orange-100 hover:bg-orange-50">
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      )}
    </div>
  );
}
