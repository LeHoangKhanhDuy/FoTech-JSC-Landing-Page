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

export interface Service {
  slug: string;
  title: string;
  text: string;
  image: Photo;
  intro: string;
  /** khi nào nên đi khám */
  signs: string[];
  /** các bước thường gặp */
  stages: string[];
  /** tên dịch vụ trong bảng giá */
  prices: string[];
}

export interface Clinic {
  name: string;
  phone: string;
  address: string;
  hours: { days: string; time: string }[];
  slides: Slide[];
  gallery: Photo;
  services: Service[];
  priceGroups: { name: string; items: { name: string; price: string; unit: string }[] }[];
  steps: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
}
