interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <span className="inline-flex rounded-full bg-blue-200/50 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-600">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-balance text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
