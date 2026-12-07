import Image from "next/image";
import { clinic } from "@/data/content";

export default function Steps() {
  return (
    <section id="process">
      <Image
        src={clinic.gallery.src}
        alt={clinic.gallery.alt}
        width={1920}
        height={900}
        sizes="100vw"
        className="h-[clamp(14rem,36vw,30rem)] w-full object-cover"
      />
      <div className="wrap section-y">
        <h2>Lần khám đầu tiên diễn ra thế nào</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {clinic.steps.map(({ title, text }, index) => (
            <li key={title}>
              <span className="flex size-10 items-center justify-center rounded-full bg-mint font-bold text-primary" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="mt-3">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
