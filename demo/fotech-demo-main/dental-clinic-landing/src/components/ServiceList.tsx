import Image from "next/image";
import Link from "next/link";
import { clinic } from "@/data/content";

export default function ServiceList() {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
      {clinic.services.map(({ slug, title, text, image }) => (
        <li key={slug}>
          <Link className="group block" href={`/dich-vu/${slug}`}>
            <Image src={image.src} alt="" width={800} height={600} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-4/3 w-full rounded-xl object-cover" />
            <h3 className="mt-4 text-primary group-hover:underline">{title}</h3>
            <p className="mt-1 text-muted-foreground">{text}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
