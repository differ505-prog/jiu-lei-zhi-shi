interface TagProps {
  children: React.ReactNode;
  tone?: "amber" | "wine" | "rice" | "slate";
}

const toneMap = {
  amber: "border-amber-300/25 bg-amber-400/8 text-amber-100/90",
  wine: "border-rose-300/25 bg-rose-400/8 text-rose-100/90",
  rice: "border-stone-300/20 bg-stone-200/8 text-stone-200",
  slate: "border-stone-200/20 bg-stone-100/6 text-stone-300",
} as const;

export function Tag({ children, tone = "amber" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 font-mono text-[11px] tracking-[0.12em] ${toneMap[tone]}`}
    >
      {children}
    </span>
  );
}
