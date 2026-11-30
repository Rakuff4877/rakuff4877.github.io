// Public resume data. Home address and phone are intentionally omitted.

export type Role = { org: string; place: string; title: string; dates: string };

export const education = [
  {
    school: "Howard University School of Law",
    place: "Washington, D.C.",
    degree: "Juris Doctor Candidate",
    dates: "Expected May 2027",
    details: [
      ["Activities", "Leadership Council on Legal Diversity (LCLD), Mentee; Howard Law Transactional Negotiation Team, Founding Member."],
      ["Pro Bono", "ABA Tax Section Virtual Settlement Week, Volunteer."],
      ["Coursework", "Federal Income Tax, Partnership Taxation, International Tax, Corporate Tax (Spring 2027)."],
    ] as [string, string][],
  },
  {
    school: "York College of Pennsylvania",
    place: "York, PA",
    degree: "Bachelor of Science in Accounting, Finance",
    dates: "May 2020",
    details: [] as [string, string][],
  },
];

export const experience: Role[] = [
  {
    org: "District of Columbia Office of Tax and Revenue, Office of General Counsel",
    place: "Washington, D.C.",
    title: "Law Clerk Extern",
    dates: "Fall 2026",
  },
  {
    org: "Andersen Tax",
    place: "Philadelphia, PA",
    title: "Summer Associate",
    dates: "Summer 2026",
  },
  {
    org: "Benn Law Firm",
    place: "York, PA",
    title: "Summer Associate",
    dates: "May 2025 – December 2025",
  },
  {
    org: "Standish Management (Client: Ecosystem Investment Partners)",
    place: "Baltimore, MD",
    title: "Onsite Senior Fund Accountant",
    dates: "Apr. 2021 – Jul. 2024",
  },
  {
    org: "Cohen & Company",
    place: "Hunt Valley, MD",
    title: "Family Office/HNW Advisory Associate",
    dates: "May 2020 – Apr. 2021",
  },
];

export const extras: [string, string][] = [
  ["Languages", "Spanish and Arabic"],
  ["Skills", "Legal research and writing, contract drafting, corporate compliance, financial reporting, data analysis (Excel, Power BI); AI workflow design and prompt engineering (Claude, Claude Code)."],
  ["Interests", "Marathon running, cycling, food blogging, European & American travel, soccer, AI/Tech conferences."],
];
