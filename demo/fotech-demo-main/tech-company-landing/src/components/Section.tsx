import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  alt?: boolean;
  children: ReactNode;
}

export default function Section({ id, title, alt, children }: SectionProps) {
  return (
    <section id={id} className={`section-y ${alt ? "bg-muted" : ""}`}>
      <div className="wrap">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
