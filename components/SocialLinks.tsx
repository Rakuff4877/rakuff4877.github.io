import { GitHubIcon, GlobeIcon, LinkedInIcon, MailIcon } from "./icons";
import { site } from "@/lib/site";

const btn =
  "grid size-[42px] place-items-center rounded-full border border-hairline text-ink transition-colors hover:border-ink";

export function SocialLinks() {
  return (
    <ul className="flex gap-2.5">
      <li>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={btn} aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </li>
      <li>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className={btn} aria-label="GitHub">
          <GitHubIcon />
        </a>
      </li>
      {site.website && (
        <li>
          <a href={site.website} target="_blank" rel="noopener noreferrer" className={btn} aria-label="Website">
            <GlobeIcon />
          </a>
        </li>
      )}
      <li>
        <a href={`mailto:${site.email}`} className={btn} aria-label="Email">
          <MailIcon />
        </a>
      </li>
    </ul>
  );
}
