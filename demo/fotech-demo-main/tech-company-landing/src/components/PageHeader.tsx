import Link from "next/link";

interface PageHeaderProps {
  title: string;
  lead: string;
  parent?: { href: string; label: string };
}

export default function PageHeader({ title, lead, parent }: PageHeaderProps) {
  return (
    <header className="bg-primary py-14 text-white md:py-20">
      <div className="wrap">
        {parent && (
          <Link className="mb-4 inline-block text-white/80 underline underline-offset-4 hover:text-white" href={parent.href}>
            {parent.label}
          </Link>
        )}
        <h1 className="max-w-[20ch] text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] tracking-tight">{title}</h1>
        <p className="mt-4 max-w-[60ch] text-lg text-white/85">{lead}</p>
      </div>
    </header>
  );
}
