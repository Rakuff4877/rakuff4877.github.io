export type SkillGroup = { n: string; title: string; blurb: string; items: string[]; projects?: string[] };

export const skills: SkillGroup[] = [
  {
    n: "01",
    title: "AI tooling",
    blurb: "I design AI workflows where the model drafts and code checks its work against the source.",
    items: [
      "Claude, Claude Code and the Claude API",
      "Prompt design with fixed output formats",
      "Scheduled AI research tasks",
      "Multi-agent workflows with human review gates",
      "Citation and quotation checking in code",
      "Removing personal details before anything goes to the AI",
      "Python / FastAPI, React, Node.js, SQLite, PostgreSQL",
    ],
    projects: ["tax-memo-tool", "corporate-taxation-weekly-briefing", "bookkeeping-agent-pipeline", "clearwater-intelligence", "paige", "passerby"],
  },
];
