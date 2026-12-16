import { Facebook, Linkedin, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/fosales/FoSale_Logo.webp";
import Reveal from "@/components/ui/Reveal";

const email = "contact@fotech.solutions";
const socialLinks = [
  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com/fotechvn" },
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/fotech-solutions/" },
];
const heading = "mb-3 text-base font-bold text-white";
const links = "flex flex-col items-start gap-3";

type FoSalesFooterProps = {
  onDemo: () => void;
  onConsult: () => void;
};

export default function FoSalesFooter({ onDemo, onConsult }: FoSalesFooterProps) {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#401b0c] text-sm text-orange-50/85 [&_a]:transition-colors [&_a:hover]:text-orange-300 [&_button]:cursor-pointer [&_button]:text-left [&_button]:transition-colors [&_button:hover]:text-orange-300"
    >
      <div
        aria-hidden="true"
        className="absolute -top-px left-1/2 h-5 w-[105%] -translate-x-1/2 rounded-b-[50%_100%] bg-orange-50 sm:h-9"
      />
      <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-6 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 lg:grid-cols-[1.5fr_0.85fr_0.95fr_1.1fr] xl:gap-12">
          <Reveal className="col-span-2 sm:col-span-1">
            <Link
              to="#hero"
              aria-label="FoSales - về đầu trang"
              className="inline-flex items-center gap-3"
            >
              <img
                src={logo}
                alt=""
                className="size-12 rounded-xl bg-white object-contain"
              />
              <span>
                <strong className="block text-2xl font-extrabold text-white">
                  FoSales
                </strong>
                Product by FoTech Solutions
              </span>
            </Link>
            <p className="mt-4 max-w-sm leading-6 text-justify">
              FoSales là giải pháp quản lý bán hàng POS toàn diện, giúp nhà bán
              lẻ tối ưu chi phí vận hành, kiểm soát tồn kho chính xác, bứt phá
              doanh thu mỗi ngày và quản lý hiệu quả trên một nền tảng duy nhất.
            </p>
            <div className="mt-4 flex gap-2.5">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`FoTech Solutions trên ${label}`}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/15"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className={heading}>Sản phẩm</h2>
            <nav aria-label="Sản phẩm FoSales" className={links}>
              <Link to="#features">Tính năng</Link>
              <Link to="#workflow">Quy trình bán hàng</Link>
              <Link to="#pricing">Bảng giá</Link>
              <Link to="#faq">Câu hỏi thường gặp</Link>
              <button type="button" onClick={onDemo}>
                Đặt lịch demo
              </button>
              <button type="button" onClick={onConsult}>
                Liên hệ tư vấn
              </button>
            </nav>
          </Reveal>

          <Reveal delay={0.16}>
            <h2 className={heading}>Tài nguyên</h2>
            <nav aria-label="Tài nguyên FoSales" className={links}>
              <Link to="/app/webdesign">Thiết kế website</Link>
              <Link to="/app/fohrm">FoHRM | Nhân sự</Link>
              <Link to="/app/fomed">FoMed | Phòng khám</Link>
              <Link to="/app/fosales">FoSales | Bán hàng</Link>
            </nav>
          </Reveal>

          <Reveal delay={0.24} className="col-span-2 sm:col-span-1">
            <h2 className={heading}>Liên hệ</h2>
            <address className="space-y-3 not-italic [&_svg]:shrink-0 [&_svg]:text-orange-300">
              <a className="flex items-center gap-3" href={`mailto:${email}`}>
                <Mail size={16} /> {email}
              </a>
              <p className="flex items-center gap-3">
                <MapPin size={16} /> TP. Hồ Chí Minh, Việt Nam
              </p>
            </address>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-orange-50/75 sm:pr-16">
          <p>
            © {new Date().getFullYear()} FoTech Solutions. All rights reserved.
          </p>
          <div className="flex flex-col items-start gap-3 pr-14 min-[390px]:flex-row min-[390px]:gap-2 sm:gap-4 sm:pr-0">
            {["Chính sách bảo mật", "Điều khoản sử dụng"].map((label) => (
              <a
                key={label}
                href={`mailto:${email}?subject=${encodeURIComponent(`${label} FoSales`)}`}
                className="border-white/30 min-[390px]:border-r min-[390px]:pr-2 sm:pr-4"
              >
                {label}
              </a>
            ))}
            <button type="button" onClick={onConsult}>
              Liên hệ
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
