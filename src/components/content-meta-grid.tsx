interface ContentMetaGridProps {
  items: Array<{
    label: string;
    value: string;
  }>;
}

export function ContentMetaGrid({ items }: ContentMetaGridProps) {
  return (
    <section className="overflow-hidden rounded-xl border-y border-stone-200/12 bg-[#111318]">
      <dl className="grid gap-px bg-stone-200/10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={`${item.label}-${item.value}`}
            className="bg-[#111318] px-5 py-4"
          >
            <dt className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
              {item.label}
            </dt>
            <dd className="mt-1.5 font-mono tabular-nums text-sm leading-6 text-stone-100">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
