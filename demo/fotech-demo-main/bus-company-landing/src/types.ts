export interface Photo {
  src: string;
  alt: string;
}

export interface Company {
  name: string;
  phone: string;
  offices: { name: string; address: string }[];
  hours: { days: string; time: string }[];
  fleet: { title: string; text: string; image: Photo }[];
  slides: { title: string; text: string; cta: { label: string; href: string }; image: Photo }[];
  routes: { slug: string; description: string; from: string; to: string; minutes: number; image: Photo; times: string[]; price: number; vehicle: string }[];
  steps: { title: string; text: string }[];
  credits: { label: string; author: string; href: string }[];
  faq: { question: string; answer: string }[];
}
