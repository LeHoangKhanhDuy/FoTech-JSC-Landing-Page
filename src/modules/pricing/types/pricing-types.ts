export type ServiceId = 'website' | 'fohrm' | 'fomed' | 'fosales' | 'custom';

export interface ServicePartnerBrand {
  name: string;
  logo: string;
  badgeText?: string;
  bgColor?: string;
  textColor?: string;
}

export interface ServiceTabItemData {
  id: ServiceId;
  tabLabel: string;
  title: string;
  subtitle: string;
  bullets: string[];
  brands: ServicePartnerBrand[];
  buttonText: string;
  href?: string;
  badge: string;
  previewType: ServiceId;
}
