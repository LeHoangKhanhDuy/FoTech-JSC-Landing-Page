import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";

export default function ServiceList({ exclude }: { exclude?: string }) {
  return (
    <ul className="grid gap-x-16 md:grid-cols-2">
      {content.services.filter(({ slug }) => slug !== exclude).map(({ slug, image, title, text }) => (
        <li key={slug} className="border-t border-input">
          <Link className="group flex gap-5 py-6" href={`/dich-vu/${slug}`}>
            <Image src={image.src} alt="" width={800} height={500} sizes="(min-width: 640px) 176px, 96px" className="size-24 shrink-0 rounded-md object-cover sm:h-28 sm:w-44" />
            <div>
              <h3 className="text-brand-dark group-hover:text-primary group-hover:underline">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
