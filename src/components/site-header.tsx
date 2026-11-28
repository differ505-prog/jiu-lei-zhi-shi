"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BookOpenText, FlaskConical, Grape, Martini } from "lucide-react";

import {
  CommandSearch,
  type SearchIndexItem,
} from "@/components/command-search";

const navigation = [
  {
    href: "/spirits",
    label: "烈酒圖鑑",
    icon: Martini,
  },
  {
    href: "/wines",
    label: "葡萄酒窖",
    icon: Grape,
  },
  {
    href: "/sakes",
    label: "清酒紀行",
    icon: BookOpenText,
  },
  {
    href: "/mixology",
    label: "調酒實驗室",
    icon: FlaskConical,
  },
] as const;

export function SiteHeader({
  searchItems,
}: {
  searchItems: SearchIndexItem[];
}) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/12 bg-[#0c0d10]/95 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-stone-200/15 bg-[#13151a] text-amber-200 transition duration-150 group-hover:border-stone-200/30">
              <Martini className="h-4.5 w-4.5" />
            </span>
            <span>
              <span className="block font-serif text-base tracking-[0.06em] text-stone-100">
                Amber Archive
              </span>
              <span className="block font-mono text-[10px] tracking-[0.24em] text-stone-500">
                PRIVATE TASTING INDEX
              </span>
            </span>
          </Link>

          <CommandSearch items={searchItems} />
        </div>

        <nav className="-mb-3 flex gap-6 overflow-x-auto border-t border-stone-200/10 pt-1">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border-b-2 text-sm transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 ${
                  active
                    ? "border-amber-400/70 text-stone-50"
                    : "border-transparent text-stone-400 hover:border-stone-200/25 hover:text-stone-100"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    active ? "text-amber-200" : "text-stone-500"
                  }`}
                />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
