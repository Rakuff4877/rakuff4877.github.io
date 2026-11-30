import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="Rapha AI — home">
      <span className="heading text-[19px]">{site.name}</span>
      <span className="rounded-full border border-ink px-[7px] py-[1px] text-[10px] font-semibold leading-[14px] text-ink">
        {site.badge}
      </span>
    </Link>
  );
}
