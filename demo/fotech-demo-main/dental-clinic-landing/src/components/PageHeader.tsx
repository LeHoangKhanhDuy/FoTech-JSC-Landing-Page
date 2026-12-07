import Link from "next/link";

interface PageHeaderProps {
  title: string;
  lead: string;
  parent?: { href: string; label: string };
}

export default function PageHeader({ title, lead, parent }: PageHeaderProps) {
  return (
    <header className="bg-mint py-12 md:py-16">
      <div className="wrap">
        {parent && (
          <Link className="mb-3 inline-block text-primary underline underline-offset-4" href={parent.href}>
            {parent.label}
          </Link>
        )}
        <h1 className="max-w-[22ch] text-[clamp(2rem,4.4vw,3rem)] leading-[1.15] tracking-tight text-primary">{title}</h1>
        <p className="mt-3 max-w-[60ch] text-lg">{lead}</p>
      </div>
    </header>
  );
}
