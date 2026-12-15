import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown, ChevronRight, CircleHelp, Headset,
  Layers, Menu, PanelsTopLeft, Tag, X,
} from "lucide-react";
import type { NavbarPageConfig } from "./navbarData";
import { webDesignProjects } from "@/modules/webdesign/data/content";
import { cn } from "@/lib/utils";

const menuRow = "flex w-full items-center gap-2.5 rounded-2xl px-3 py-3.5 text-left font-medium";
const divider = "mt-2.5 border-t border-[#1539621c] pt-2.5 dark:border-white/15";
const highlight = "hover:bg-white/85 aria-expanded:bg-white/85 dark:hover:bg-white/10 dark:aria-expanded:bg-white/10";

const categories = [
  { label: "Hệ sinh thái", icon: Layers },
  { label: "Dịch vụ", icon: Headset },
  { label: "Mẫu website", icon: PanelsTopLeft },
  { label: "Bảng giá", icon: Tag },
  { label: "Câu hỏi thường gặp", icon: CircleHelp },
];

const products = [
  { title: "FoHRM | Quản trị nhân sự", href: "/app/fohrm", section: "#features",
    features: ["Chấm công FaceID", "Phân ca làm việc", "Tính lương tự động", "Trợ lý FINA AI"] },
  { title: "FoMed | Quản lý phòng khám", href: "/app/fomed", section: "#features",
    features: ["Đặt lịch khám", "Quản lý bệnh nhân", "Bệnh án điện tử", "Kho thuốc & kê đơn"] },
  { title: "Troo.vn | Trọ & căn hộ", href: "/?service=troovn#solutions", section: "",
    features: ["Tìm phòng trọ", "Hợp đồng điện tử", "Hóa đơn điện nước", "Thanh toán VietQR"] },
  { title: "FoCode | Sàn mã nguồn", href: "/?service=focode#solutions", section: "",
    features: ["Mã nguồn website", "Ứng dụng di động", "UI Kit", "Hỗ trợ cài đặt"] },
];

const links = [
  [],
  [["Thiết kế website", "/app/webdesign"], ["Phần mềm theo yêu cầu", "/?service=custom#solutions"],
   ["Quy trình triển khai", "/#why-trust"], ["Tích hợp hệ thống", "/#integrations"]],
  webDesignProjects.map(({ title, href }) => [title, href]),
  [["Quản trị nhân sự", "/app/fohrm#pricing"], ["Quản lý phòng khám", "/app/fomed#pricing"],
   ["Thiết kế website", "/app/webdesign#pricing"]],
  [["FoTech Solutions", "/#faq"], ["FoHRM", "/app/fohrm#faq"], ["Thiết kế website", "/app/webdesign#faq"]],
];

function MenuContent({ index }: { index: number }) {
  if (index === 0) return products.map(({ title, href, section, features }) => (
    <div key={title}>
      <Link className="mt-3 mb-1 flex min-h-9 items-center text-[15px] font-bold lg:mt-0 lg:mb-3.5 lg:min-h-0 lg:text-lg" to={href}>{title}</Link>
      <div className="grid grid-cols-2 gap-x-2.5 text-[13px] lg:grid-cols-4 lg:gap-3 lg:text-[15px]">
        {features.map(feature => <Link className="flex items-center max-lg:min-h-10" key={feature} to={href + section}>{feature}</Link>)}
      </div>
    </div>
  ));

  return (
    <div>
      <h3 className="mb-3.5 hidden text-lg font-bold lg:block">{categories[index].label}</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {links[index].map(([title, href]) => (
          <a key={href} className={cn(menuRow, "justify-between bg-white/85 dark:bg-white/10")} href={href} target={index === 2 ? "_blank" : undefined} rel="noopener noreferrer">
            {title}<ChevronRight size={16} />
          </a>
        ))}
      </div>
    </div>
  );
}

interface HomeMenuProps {
  config: NavbarPageConfig;
  onConsult: () => void;
}

export default function HomeMenu({ config, onConsult }: HomeMenuProps) {
  const reducedMotion = useReducedMotion();
  const collapse = {
    initial: { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: { height: 0, opacity: 0 },
    transition: { duration: reducedMotion ? 0 : 0.24, ease: "easeInOut" as const },
  };
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);

  function close() {
    window.clearTimeout(timer.current);
    setOpen(false);
    setActive(0);
  }

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      (trigger.current?.offsetWidth ? trigger : mobile).current?.focus();
    }
    document.addEventListener("keydown", escape);
    const breakpoint = matchMedia("(min-width: 1024px)");
    document.addEventListener("pointerdown", outside);
    breakpoint.addEventListener("change", close);
    return () => {
      window.clearTimeout(timer.current);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      breakpoint.removeEventListener("change", close);
    };
  }, [open]);

  const mainLinks = config.navLinks.map(({ href, label }) => (
    <Link key={href} to={href} onMouseEnter={() => { if (trigger.current?.offsetWidth) close(); }}>{label}</Link>
  ));

  return (
    <header className="fixed inset-x-0 top-3 z-[60] pointer-events-none px-2 sm:px-6">
      <nav data-product={config.productId} ref={nav} className={cn(
          "pointer-events-auto mx-auto max-w-[1120px] rounded-[26px] border border-white/80 text-[#202328] shadow-[0_12px_32px_#142d481c,0_3px_6px_#09203812] backdrop-blur-xl lg:rounded-[34px] [&_button]:cursor-pointer",
          "dark:border-white/15 dark:bg-linear-[155deg,#112840f7,#0b1426f5] dark:text-slate-100 dark:[&_a:hover]:text-sky-300",
          config.productId === "fomed"
            ? "bg-linear-[150deg,#dff9f3f5,#ffffffef] [&_a:hover]:text-emerald-700 [&_a:focus-visible]:text-emerald-700"
            : "bg-linear-[165deg,#e3f5fff2,#ffffffeb] [&_a:hover]:text-[#0877ea] [&_a:focus-visible]:text-[#0877ea]"
        )} aria-label="Điều hướng chính"
        onMouseEnter={() => window.clearTimeout(timer.current)}
        onMouseLeave={() => {
          if (open && trigger.current?.offsetWidth) timer.current = window.setTimeout(close, 160);
        }}
        onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close(); }}
        onClick={event => { if ((event.target as Element).closest("a")) close(); }}>
        <div className="flex items-center justify-between py-[7px] pr-1.5 pl-2.5 text-[15px] max-[366px]:text-[13px] lg:py-2.5 lg:pr-3 lg:pl-5 lg:text-base">
          <Link to="/" className={`flex items-center font-extrabold tracking-tight ${config.accentTextClass} dark:text-sky-400`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img className="max-[366px]:w-7" src={config.logoSrc ?? "/FINA_Logo.png"} width="38" height="38" alt="" />
            <span className="leading-tight">
              {config.brandName}
              {config.productId && (
                <span className="block text-[11px] font-medium tracking-normal text-slate-600 dark:text-slate-300 max-sm:hidden">
                  {config.tagline}
                </span>
              )}
            </span>
          </Link>
          <div className={cn("hidden items-center font-medium lg:flex", config.productId === "website" ? "gap-[clamp(12px,1.25vw,20px)] text-sm whitespace-nowrap" : "gap-7 text-[15px]")}>
            {mainLinks[0]}
            {config.showProducts && <button ref={trigger} className={cn("flex items-center gap-[7px] rounded-[14px] px-3.5 py-2.5", highlight)} aria-expanded={open} aria-controls="home-products"
              onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }}
              onClick={event => {
                if (open && (event.detail === 0 || matchMedia("(hover: none)").matches)) close();
                else setOpen(true);
              }}>
              Sản phẩm <ChevronDown size={16} className={open ? "rotate-180" : ""} />
            </button>}
            {mainLinks.slice(1)}
          </div>
          <button className={cn(
            "ml-auto rounded-full px-3 py-[9px] text-xs font-semibold text-white max-[366px]:px-[9px] max-[366px]:text-[11px] lg:ml-0 lg:px-5 lg:py-3 lg:text-[15px]",
            config.productId ? config.ctaClass : "bg-[#232323] hover:bg-[#1267da] dark:bg-[#1267da]",
            config.productId === "website" && "max-[391px]:max-w-[104px] max-[391px]:leading-tight"
          )} onClick={() => { close(); onConsult(); }}>{config.ctaLabel}</button>
          <button ref={mobile} className="lg:hidden p-2" aria-expanded={open} aria-controls="home-products"
            aria-label={open ? "Đóng menu" : "Mở menu"} onClick={() => open ? close() : setOpen(true)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence initial={false}>
          {open && (
          <motion.div {...collapse} className="overflow-hidden rounded-b-[26px]">
          <div id="home-products" className="max-h-[calc(100dvh-86px)] overflow-y-auto overscroll-contain px-2.5 pt-1 pb-4.5 max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden lg:grid lg:max-h-[calc(100dvh-100px)] lg:grid-cols-[255px_minmax(0,1fr)] lg:pt-4 lg:pr-5.5 lg:pb-8 lg:pl-3.5" data-lenis-prevent>
            <div className="lg:border-r lg:border-[#1539621c] lg:pr-3.5 dark:lg:border-white/15">
              {config.showProducts && categories.map(({ label, icon: Icon }, index) => (
                <div key={label} className={index === 3 ? divider : undefined}>
                  <button className={cn(menuRow, highlight, "group")} aria-expanded={active === index}
                    onPointerEnter={event => {
                      if (event.pointerType === "mouse" && trigger.current?.offsetWidth) setActive(index);
                    }}
                    onClick={() => setActive(active === index && mobile.current?.offsetWidth ? -1 : index)}>
                    <Icon size={19} />{label}<ChevronRight className="ml-auto motion-safe:transition-transform motion-safe:duration-240 max-lg:group-aria-expanded:rotate-90" size={15} />
                  </button>
                  <AnimatePresence initial={false}>
                    {active === index && (
                      <motion.div {...collapse} className="overflow-hidden lg:hidden">
                        <div className="px-2.5 pt-1.5 pb-3"><MenuContent index={index} /></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className={cn(
                "flex flex-col lg:hidden",
                config.showProducts ? cn("gap-5 p-3", divider) : "gap-0.5 [&_a]:rounded-2xl [&_a]:px-4 [&_a]:py-3 [&_a]:font-medium [&_a:hover]:bg-white/85 dark:[&_a:hover]:bg-white/10"
              )}>{mainLinks}</div>
            </div>
            {config.showProducts && active >= 0 && (
              <motion.div
                key={active}
                initial={reducedMotion ? false : { opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="hidden gap-8 pt-3 pb-4.5 pl-8 lg:grid"
              >
                <MenuContent index={active} />
              </motion.div>
            )}
          </div>
          </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
