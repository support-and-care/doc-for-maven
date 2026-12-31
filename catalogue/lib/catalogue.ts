// Types and helpers shared by server and client code.
// Keep this file free of Node.js imports: the search runs in the browser.

export type CategoryId = "build" | "testing" | "packaging" | "quality";

export type Maintainer = "core" | "mojohaus" | "community";

// "ok" means the last security scan found no known CVEs.
// Plugins without a scan result show as pending.
export type SecurityStatus = "ok" | "pending";

export type Plugin = {
  name: string;
  summary: string;
  task: string;
  category: CategoryId;
  maintainer: Maintainer;
  version: string;
  docs: string;
  source: string;
  keywords?: string[];
  security?: SecurityStatus;
};

export type Category = {
  id: CategoryId;
  label: string;
};

// Order of the tiles on the landing page.
export const CATEGORIES: Category[] = [
  { id: "build", label: "Build" },
  { id: "testing", label: "Testing" },
  { id: "packaging", label: "Packaging" },
  { id: "quality", label: "Quality" },
];

// "maven-compiler-plugin" -> "compiler", "versions-maven-plugin" -> "versions"
export function shortName(name: string): string {
  return name.replace(/^maven-/, "").replace(/-maven-plugin$|-plugin$/, "");
}

// Words that carry no meaning in a search like "run my tests".
const STOP_WORDS = new Set(["a", "an", "the", "my", "for", "to", "of", "and", "i", "want"]);

function searchText(plugin: Plugin): string {
  return [
    plugin.name,
    plugin.summary,
    plugin.task,
    plugin.category,
    ...(plugin.keywords ?? []),
  ]
    .join(" ")
    .toLowerCase();
}

// Matches plugin names and the plain-language fields of the YAML (task, summary,
// keywords), so "run my tests" finds surefire, and "surefire" works too.
// Every meaningful word of the query must appear somewhere in the plugin's text.
export function matchesQuery(plugin: Plugin, query: string): boolean {
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9.-]+/)
    .filter((word) => word && !STOP_WORDS.has(word));
  if (words.length === 0) return true;
  const text = searchText(plugin);
  return words.every((word) => text.includes(word));
}
