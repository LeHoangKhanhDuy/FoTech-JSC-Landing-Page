import Image from "next/image";
import { content } from "@/data/content";

export default function About() {
  const { about, stats } = content;

  return (
    <section id="about" className="section-y">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-2 md:gap-16">
          <h2>{about.title}</h2>
          <div>
            <p className="text-lg">{about.text}</p>
            <ul className="mt-5 list-disc pl-5 marker:text-primary">
              {about.checks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-8 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <Image
            src={about.image.src}
            alt={about.image.alt}
            width={1200}
            height={900}
            sizes="(min-width: 768px) 58vw, 100vw"
            className="h-full w-full rounded-md object-cover"
          />
          <div className="flex flex-col justify-between gap-10">
            <dl className="space-y-5">
              {about.cards.map(({ title, text }) => (
                <div key={title}>
                  <dt className="font-bold text-primary">{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t-2 border-brand-dark pt-5">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-2xl font-bold text-brand-dark">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
