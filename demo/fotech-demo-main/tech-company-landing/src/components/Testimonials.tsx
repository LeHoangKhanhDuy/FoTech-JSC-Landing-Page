import { content } from "@/data/content";
import Section from "./Section";

export default function Testimonials() {
  const [lead, ...others] = content.feedback;

  return (
    <Section id="feedback" title="Khách hàng nói gì">
      <div className="mt-10 grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
        {lead && (
          <figure>
            <blockquote className="text-[clamp(1.5rem,3vw,2.25rem)] leading-snug text-primary">“{lead.quote}”</blockquote>
            <figcaption className="mt-5 text-muted-foreground">
              <b className="text-foreground">{lead.name}</b>, {lead.role}
            </figcaption>
          </figure>
        )}
        <div className="space-y-8">
          {others.map(({ quote, name, role }) => (
            <figure key={name} className="border-t pt-5">
              <blockquote className="text-lg">“{quote}”</blockquote>
              <figcaption className="mt-2 text-sm text-muted-foreground">
                <b className="text-foreground">{name}</b>, {role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
