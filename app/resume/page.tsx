import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ArrowUpRight } from "@/components/icons";
import { education, experience, extras } from "@/content/resume";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Resume" };

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-b border-hairline py-8 md:grid-cols-[200px_1fr] md:gap-8 print:grid-cols-[130px_1fr] print:gap-4 print:py-3">
      <h2 className="heading text-[19px] leading-[1.15] print:text-[13px]">{title}</h2>
      <div className="max-w-[680px] space-y-7 print:space-y-3">{children}</div>
    </section>
  );
}

function Entry({ org, place, title, dates, children }: { org: string; place: string; title: string; dates: string; children?: React.ReactNode }) {
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 print:flex-row print:justify-between">
        <h3 className="text-[15px] font-semibold leading-[1.35] text-ink print:text-[11px]">{org}</h3>
        <p className="shrink-0 text-[12.5px] tabular-nums text-muted print:text-[10px]">{dates}</p>
      </div>
      <p className="mt-0.5 text-[13.5px] text-body print:text-[10.5px]">
        {title} · {place}
      </p>
      {children}
    </div>
  );
}

export default function ResumePage() {
  return (
    <>
      <div className="print:hidden">
        <PageHeader title="Resume" intro="Law student looking to pursue opportunities in tax law, with a background in accounting and finance." />
        <div className="flex flex-wrap items-center gap-4 border-b border-hairline py-6">
          <a
            href="/rapheal-akuffo-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-semibold text-white transition-opacity hover:opacity-85"
          >
            Download PDF <ArrowUpRight />
          </a>
          <a href={`mailto:${site.email}`} className="text-[13px] font-semibold text-ink hover:underline">
            {site.email}
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-ink hover:underline">
            github.com/Rakuff4877
          </a>
        </div>
      </div>

      {/* Print-only header used for the PDF version */}
      <div className="hidden print:block print:border-b print:border-rule print:pb-2">
        <p className="display text-[30px]">Rapheal Akuffo</p>
        <p className="mt-1 text-[10.5px] text-body">{site.email} · github.com/Rakuff4877</p>
      </div>

      <div className="text-[14px] leading-[1.6] text-body print:text-[10.5px] print:leading-[1.45]">
        <Block title="Education">
          {education.map((e) => (
            <Entry key={e.school} org={e.school} place={e.place} title={e.degree} dates={e.dates}>
              {e.details.length > 0 && (
                <dl className="mt-2 space-y-1">
                  {e.details.map(([k, v]) => (
                    <div key={k}>
                      <dt className="inline font-semibold text-ink">{k}: </dt>
                      <dd className="inline">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </Entry>
          ))}
        </Block>

        <Block title="Experience">
          {experience.map((r) => (
            <Entry key={r.org} org={r.org} place={r.place} title={r.title} dates={r.dates} />
          ))}
        </Block>

        <Block title="Languages, skills & interests">
          <dl className="space-y-1.5">
            {extras.map(([k, v]) => (
              <div key={k}>
                <dt className="inline font-semibold text-ink">{k}: </dt>
                <dd className="inline">{v}</dd>
              </div>
            ))}
          </dl>
        </Block>
      </div>
    </>
  );
}
