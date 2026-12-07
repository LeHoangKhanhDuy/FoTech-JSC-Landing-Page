import Image from "next/image";
import { company } from "@/data/content";

export default function Fleet() {
  return (
    <section id="fleet" className="section-y bg-muted">
      <div className="wrap">
        <h2>Loại xe</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {company.fleet.map(({ title, text, image }) => (
            <li key={title} className="overflow-hidden rounded-xl border bg-background">
              <Image src={image.src} alt={image.alt} width={600} height={400} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-3/2 w-full object-cover" />
              <div className="p-4">
                <h3>{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
