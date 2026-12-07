export interface Photo {
  src: string;
  alt: string;
}

export interface Slide {
  title: string;
  text: string;
  cta: { label: string; href: string };
  image: Photo;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Service extends TitledText {
  slug: string;
  image: Photo;
  intro: string;
  includes: string[];
}

export interface ProcessStep extends TitledText {
  /** tuần bắt đầu (tính từ 1) và số tuần kéo dài, trên lịch 8 tuần */
  start: number;
  weeks: number;
  /** thứ khách nhận được khi xong bước này */
  deliverable: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface SiteContent {
  company: string;
  logo: { main: string; accent: string };
  slides: Slide[];
  stats: Stat[];
  about: {
    title: string;
    text: string;
    checks: string[];
    image: Photo;
    cards: TitledText[];
  };
  services: Service[];
  process: ProcessStep[];
  feedback: Testimonial[];
  contact: { address: string; phone: string; email: string };
}
