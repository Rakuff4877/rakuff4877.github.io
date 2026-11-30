import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ArrowRight, ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "The best way to reach me.",
    Icon: MailIcon,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: site.linkedin,
    note: "Experience, updates and recommendations.",
    Icon: LinkedInIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Rakuff4877",
    href: site.github,
    note: "Code for my projects and class builds.",
    Icon: GitHubIcon,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" intro="Open to conversations about tax, M&A and practical AI in legal work." />

      <ul className="mt-2">
        {channels.map(({ label, value, href, note, Icon, external }) => (
          <li key={label} className="border-b border-hairline">
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group grid items-center gap-3 py-8 md:grid-cols-[200px_1fr_auto] md:gap-8"
            >
              <span className="flex items-center gap-3">
                <span className="grid size-[42px] place-items-center rounded-full border border-hairline text-ink transition-colors group-hover:border-ink">
                  <Icon />
                </span>
                <span className="heading text-[19px]">{label}</span>
              </span>
              <span>
                <span className="block break-all text-[clamp(20px,2.6vw,30px)] font-semibold tracking-[-0.02em] text-ink group-hover:underline">
                  {value}
                </span>
                <span className="mt-1 block text-[13.5px] text-muted">{note}</span>
              </span>
              <span className="hidden text-ink md:block">
                <ArrowUpRight />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-4 rounded-xl bg-page p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <p className="max-w-[520px] text-[14.5px] leading-[1.6] text-body">
          J.D. candidate at Howard University School of Law, expected May 2027. Interested in tax, M&A and how AI can make legal research faster without making it less reliable.
        </p>
        <div className="flex flex-wrap gap-4 text-[13px] font-semibold text-ink">
          <Link href="/resume" className="inline-flex items-center gap-1.5 hover:underline">
            Resume <ArrowRight />
          </Link>
          <Link href="/projects" className="inline-flex items-center gap-1.5 hover:underline">
            Projects <ArrowRight />
          </Link>
        </div>
      </div>
    </>
  );
}
