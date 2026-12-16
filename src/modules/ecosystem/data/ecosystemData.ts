import { Users, Stethoscope, Building2, ShieldCheck, Activity } from 'lucide-react';
import { EcosystemProduct } from '@/modules/ecosystem/types';

export const ecosystemProducts: EcosystemProduct[] = [
  {
    id: 'fohrm',
    name: 'FoHRM',
    badge: 'AI-Powered HRM',
    topRightBadge: 'Tuân thủ 100% Luật LĐ',
    subtitle: 'Quản trị Nhân sự & Trợ lý AI Thông minh',
    description: 'Tự động hóa chấm công, tính lương và nâng tầm trải nghiệm nhân viên với Trợ lý AI FINA. Xử lý ca kíp phức tạp, tích hợp Bank API và xuất phiếu lương mật khẩu bảo mật.',
    icon: Users,
    theme: {
      iconBg: 'bg-blue-600 shadow-blue-500/25 text-white',
      badgeStyle: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/20',
      cardBorderHover: 'hover:border-blue-500/50 hover:shadow-blue-500/10 border-blue-500/20',
      subtitleColor: 'text-blue-600 dark:text-blue-400',
      checkIconColor: 'text-blue-600 dark:text-blue-400',
      statIconColor: 'text-blue-600 dark:text-blue-400',
      btnStyle: 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20',
    },
    features: [
      'Trợ lý AI FINA Tiếng Việt 24/7',
      'FaceID, GPS & QR Code Checkin',
      'Tính lương & Khấu trừ BHXH tự động',
      'Kết nối 1-click Ngân hàng Bank API',
    ],
    stats: {
      value1: '5,000+',
      label1: 'Doanh nghiệp tin dùng',
      stat1Icon: Building2,
      value2: '20+',
      label2: 'Năm kinh nghiệm',
      stat2Icon: ShieldCheck,
    },
    cta: {
      label: 'Khám phá FoHRM',
    link: '/app/fohrm',
    },
  },
  {
    id: 'fomed',
    name: 'FoMed',
    badge: 'Medical SaaS',
    subtitle: 'Quản lý Phòng khám & Y tế Số',
    description: 'Nền tảng quản lý phòng khám toàn diện, tối ưu luồng bệnh nhân, hồ sơ bệnh án điện tử (EMR), kê đơn thuốc chuẩn Bộ Y Tế và quản lý kho dược thông minh.',
    icon: Stethoscope,
    theme: {
      iconBg: 'bg-[#0B4F4A] shadow-[#0B4F4A]/25 text-white',
      badgeStyle: 'bg-[#0B4F4A]/10 text-[#0B4F4A] border-[#0B4F4A]/20 dark:bg-[#0B4F4A]/25 dark:text-[#76D7CC] dark:border-[#0B4F4A]/50',
      cardBorderHover: 'hover:border-[#0B4F4A]/50 hover:shadow-[#0B4F4A]/10 border-[#0B4F4A]/20',
      subtitleColor: 'text-[#0B4F4A] dark:text-[#76D7CC]',
      checkIconColor: 'text-[#0B4F4A] dark:text-[#76D7CC]',
      statIconColor: 'text-[#0B4F4A] dark:text-[#76D7CC]',
      btnStyle: 'border-[#0B4F4A]/40 text-[#0B4F4A] hover:bg-[#0B4F4A]/5 dark:border-[#0B4F4A]/60 dark:text-[#76D7CC] dark:hover:bg-[#0B4F4A]/20',
    },
    features: [
      'Hồ sơ bệnh án điện tử EMR chuẩn y tế',
      'Đặt lịch khám online & Nhắc lịch Zalo ZNS',
      'Quản lý kho thuốc & Doanh thu phòng khám',
    ],
    stats: {
      value1: '1,000+',
      label1: 'Phòng khám sử dụng',
      stat1Icon: Building2,
      value2: '99.9%',
      label2: 'Uptime hệ thống',
      stat2Icon: Activity,
    },
    cta: {
      label: 'Tìm hiểu FoMed',
      link: '/app/fomed',
      modalType: 'demo',
    },
  },
];
