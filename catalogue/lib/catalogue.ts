// Types and helpers shared by server and client code.
// Keep this file free of Node.js imports: the search runs in the browser.

export type CategoryId = "build" | "testing" | "packaging" | "quality";

export type Maintainer = "core" | "mojohaus" | "community";

export type Persona = "app-developer" | "library-author" | "build-engineer" | "release-manager";

// "ok" means the last security scan found no known CVEs.
// Plugins without a scan result show as pending.
export type SecurityStatus = "ok" | "pending" | "not-scanned";

export type Plugin = {
  name: string;
  summary: string;
  task: string;
  category: CategoryId;
  maintainer: Maintainer;
  personas?: Persona[];
  version: string;
  docs: string;
  source: string;
  keywords?: string[];
  security?: SecurityStatus;
  // No longer maintained: shown struck through, hidden unless asked for.
  retired?: boolean;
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

export const MAINTAINERS: Maintainer[] = ["core", "mojohaus", "community"];

export const PERSONAS: { id: Persona; label: string }[] = [
  { id: "app-developer", label: "App developer" },
  { id: "library-author", label: "Library author" },
  { id: "build-engineer", label: "Build / CI engineer" },
  { id: "release-manager", label: "Release manager" },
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
    plugin.maintainer,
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

// The most common tasks, most common first: used for the "Popular" chips.
export function popularTasks(plugins: Plugin[], limit: number): string[] {
  const counts = new Map<string, number>();
  for (const plugin of plugins) counts.set(plugin.task, (counts.get(plugin.task) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([task]) => task);
}
