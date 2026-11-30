"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { isActive, nav, site } from "@/lib/site";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden print:hidden">
      <header className="flex h-16 items-center justify-between border-b border-hairline px-5">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded-full border border-hairline"
        >
          <span className="relative block h-[8px] w-[16px]">
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-ink transition-transform ${
                open ? "top-[3px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-full bg-ink transition-transform ${
                open ? "top-[3px] -rotate-45" : "top-[6.5px]"
              }`}
            />
          </span>
        </button>
      </header>
      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="fixed inset-x-0 bottom-0 top-16 z-40 bg-card px-5 py-8">
          <ul className="space-y-5">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`heading flex items-center gap-3 text-[32px] ${active ? "" : "text-muted"}`}
                  >
                    {item.label}
                    {active && <span className="size-2 rounded-full bg-accent" aria-hidden />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="absolute bottom-8 text-[12px] text-muted">
            {site.tagline} · {site.location}
          </p>
        </nav>
      )}
    </div>
  );
}
