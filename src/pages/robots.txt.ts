import type { APIRoute } from "astro";

/** Crawlers and control tokens of AI products, grouped by operator. */
const AI_CRAWLERS = [
  {
    operator: "OpenAI",
    agents: ["GPTBot", "OAI-SearchBot", "ChatGPT-User"],
  },
  {
    operator: "Anthropic",
    agents: ["ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai"],
  },
  {
    operator: "Perplexity",
    agents: ["PerplexityBot", "Perplexity-User"],
  },
  {
    operator: "Google (the token for its AI products; Google Search is not affected)",
    agents: ["Google-Extended"],
  },
  {
    operator: "Apple (the token for its AI products)",
    agents: ["Applebot-Extended"],
  },
];

function group(agents: readonly string[]): string[] {
  return [...agents.map((agent) => `User-agent: ${agent}`), "Allow: /"];
}

export const GET: APIRoute = ({ site }) => {
  const lines = [
    "# The Theatron docs are public. Every crawler may read every page.",
    ...group(["*"]),
    "",
    "# AI crawlers are allowed on purpose, so the docs can be found, cited and used to answer",
    "# questions about Theatron. A group of its own keeps them allowed if the rule above changes.",
  ];
  for (const { operator, agents } of AI_CRAWLERS) {
    lines.push("", `# ${operator}`, ...group(agents));
  }
  if (site !== undefined) lines.push("", `Sitemap: ${new URL("/sitemap-index.xml", site).href}`);
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
