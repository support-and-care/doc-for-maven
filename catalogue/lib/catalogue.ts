// Types and helpers shared by server and client code.
// Keep this file free of Node.js imports: the search runs in the browser.

export type CategoryId = "build" | "testing" | "packaging" | "quality";

export type Maintainer = "core" | "mojohaus" | "community";

export type Persona = "app-developer" | "library-author" | "build-engineer" | "release-manager";

// "ok" means the last security scan found no known CVEs.
// Plugins without a scan result show as pending.
export type SecurityStatus = "ok" | "pending" | "not-scanned";

// A situation where another tool fits better, and the tool to use instead.
export type Alternative = {
  text: string;
  use?: string;
};

export type Guide = {
  title: string;
  url: string;
};

// One <execution> of the pom.xml snippet.
export type Execution = {
  phase?: string;
  goals: string[];
};

// The pom.xml snippet and the command shown on the plugin page.
export type Quickstart = {
  executions?: Execution[];
  configuration?: Record<string, string | number | boolean>;
  command: string;
  note?: string;
};

export type Plugin = {
  name: string;
  groupId: string;
  summary: string;
  description?: string;
  task: string;
  category: CategoryId;
  maintainer: Maintainer;
  organization?: string;
  personas?: Persona[];
  version: string;
  // YYYY-MM-DD; YAML may hand over a Date.
  released?: string | Date;
  docs: string;
  source: string;
  issues?: string;
  keywords?: string[];
  security?: SecurityStatus;
  securityReport?: string;
  // No longer maintained: shown struck through, hidden unless asked for.
  retired?: boolean;
  useWhen?: string[];
  avoidWhen?: Alternative[];
  guides?: Guide[];
  quickstart?: Quickstart;
  related?: string[];
};

// Page of one plugin in the catalogue.
export function pluginHref(name: string): string {
  return `/plugins/${name}`;
}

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

// Who stands behind each maintainer value; community plugins name their own.
const ORGANIZATIONS: Record<Maintainer, string> = {
  core: "Apache Maven project",
  mojohaus: "MojoHaus project",
  community: "Community project",
};

export function organizationOf(plugin: Plugin): string {
  return plugin.organization ?? ORGANIZATIONS[plugin.maintainer];
}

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
