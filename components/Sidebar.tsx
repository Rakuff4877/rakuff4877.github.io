"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { isActive, nav, site } from "@/lib/site";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden print:!hidden h-dvh max-h-[calc(100dvh-2.5rem)] w-[172px] shrink-0 flex-col border-r border-hairline px-6 py-7 lg:flex">
      <Logo />
      <nav aria-label="Primary" className="mt-12">
        <ul className="space-y-[18px]">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between text-[14px] transition-colors ${
                    active ? "font-semibold text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && <span className="size-[6px] rounded-full bg-accent" aria-hidden />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <p className="mt-auto text-[11px] leading-[16px] text-muted">
        {site.tagline}
        <br />
        {site.location}
        <br />
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
          github.com/Rakuff4877
        </a>
      </p>
    </aside>
  );
}
