"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Command } from "cmdk";
import { Search } from "lucide-react";
export interface SearchIndexItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  group: "快速工具" | "葡萄酒" | "葡萄品種" | "烈酒" | "清酒" | "調酒";
  keywords?: string;
}

const GROUP_ORDER: SearchIndexItem["group"][] = [
  "快速工具",
  "葡萄酒",
  "葡萄品種",
  "烈酒",
  "清酒",
  "調酒",
];

export function CommandSearch({ items }: { items: SearchIndexItem[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  // ⌘K / Ctrl+K 全域快捷鍵。
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((previous) => !previous);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelect = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const grouped = GROUP_ORDER.map((group) => ({
    group,
    entries: items.filter((item) => item.group === group),
  })).filter((section) => section.entries.length > 0);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-stone-200/15 bg-[#13151a] px-3 text-sm text-stone-400 transition duration-150 hover:border-stone-200/30 hover:text-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">搜尋酒款、產區或品種</span>
        <span className="sm:hidden">搜尋</span>
        <kbd className="rounded-sm border border-stone-200/20 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-stone-500">
          ⌘K
        </kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) {
            setQuery("");
          }
        }}
        label="全站檢索"
        shouldFilter
        className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-[2px]"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setOpen(false);
            setQuery("");
          }
        }}
      >
      <div className="w-full max-w-xl overflow-hidden rounded-xl border border-stone-200/15 bg-[#13151a] ">
        <div className="flex items-center gap-3 border-b border-stone-200/10 px-4">
          <Search className="h-4 w-4 shrink-0 text-stone-500" />
          <Command.Input
            value={query}
            onValueChange={setQuery}
            placeholder="搜尋酒款、產區或品種"
            className="min-h-[52px] w-full bg-transparent text-sm text-stone-100 outline-none placeholder:text-stone-500"
          />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setQuery("");
            }}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-sm border border-stone-200/15 px-2 font-mono text-[10px] tracking-[0.12em] text-stone-400 transition duration-150 hover:border-stone-200/30 hover:text-stone-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
          >
            ESC
          </button>
        </div>

        <Command.List className="max-h-[52vh] overflow-y-auto p-2">
          <Command.Empty className="px-4 py-8 text-center text-sm text-stone-400">
            找不到符合的內容，換個酒款名稱、產區或品種再試一次。
          </Command.Empty>

          {grouped.map((section) => (
            <Command.Group
              key={section.group}
              heading={section.group}
              className="mb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-stone-500"
            >
              {section.entries.map((item) => (
                <Command.Item
                  key={item.id}
                  value={`${item.title} ${item.subtitle} ${item.keywords ?? ""}`}
                  onSelect={() => handleSelect(item.href)}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-stone-200 data-[selected=true]:bg-[#181b21] data-[selected=true]:text-stone-50"
                >
                  <span className="min-w-0">
                    <span className="block truncate">{item.title}</span>
                    <span className="block truncate text-xs text-stone-500">
                      {item.subtitle}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-stone-600">
                    {item.href}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          ))}
        </Command.List>
      </div>
      </Command.Dialog>
    </>
  );
}
