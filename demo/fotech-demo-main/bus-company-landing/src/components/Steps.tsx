import { company } from "@/data/content";

export default function Steps() {
  return (
    <section id="process" className="section-y">
      <div className="wrap">
        <h2>Cách đặt vé</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {company.steps.map(({ title, text }, index) => (
            <li key={title} className="flex gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-secondary-foreground" aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
