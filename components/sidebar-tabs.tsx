"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "fumadocs-core/framework";

/** The docs' sections, side by side instead of in Fumadocs' dropdown. The deepest URL that holds the page is the open one. */
export function SidebarTabs({ tabs }: { tabs: { title: ReactNode; url: string }[] }) {
  const pathname = usePathname();
  const open = tabs
    .filter(({ url }) => url === "/" || pathname === url || pathname.startsWith(`${url}/`))
    .sort((a, b) => b.url.length - a.url.length)[0];
  return (
    <nav className="flex gap-5 border-b px-2">
      {tabs.map((tab) => (
        <Link
          key={tab.url}
          href={tab.url}
          aria-current={tab === open ? "true" : undefined}
          className="-mb-px border-b-2 border-transparent py-2.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-white aria-[current]:border-white aria-[current]:text-white"
        >
          {tab.title}
        </Link>
      ))}
    </nav>
  );
}
