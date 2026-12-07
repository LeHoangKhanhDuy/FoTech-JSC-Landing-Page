import Link from "next/link";

interface PageHeaderProps {
  title: string;
  lead: string;
  parent?: { href: string; label: string };
}

export default function PageHeader({ title, lead, parent }: PageHeaderProps) {
  return (
    <header className="bg-secondary py-10 md:py-14">
      <div className="wrap">
        {parent && (
          <Link className="mb-3 inline-block text-secondary-foreground underline underline-offset-4" href={parent.href}>
            {parent.label}
          </Link>
        )}
        <h1 className="text-3xl leading-tight md:text-4xl">{title}</h1>
        <p className="mt-2 max-w-[60ch] text-lg text-muted-foreground">{lead}</p>
      </div>
    </header>
  );
}
