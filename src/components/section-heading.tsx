interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="space-y-4 border-b border-stone-200/10 pb-5">
      <p className="font-mono text-[11px] tracking-[0.22em] text-stone-400">
        {eyebrow}
      </p>
      <div className="space-y-3">
        <h2 className="font-serif text-3xl tracking-[-0.01em] text-stone-100 sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
