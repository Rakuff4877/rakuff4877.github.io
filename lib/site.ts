export const site = {
  name: "Rapha",
  badge: "AI",
  tagline: "Law · Tax · AI",
  // TODO(Rapha): confirm — design says Philadelphia, resume says Laurel, MD / D.C.
  location: "Washington, D.C.",
  email: "rapheal.akuffo@law.bison.howard.edu",
  // TODO(Rapha): add LinkedIn URL
  linkedin: "https://www.linkedin.com/in/raphealakuffo",
  github: "https://github.com/Rakuff4877",
  // Optional personal website (globe icon); empty hides it.
  website: "",
};

export const nav = [
  { href: "/", label: "About Me" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
