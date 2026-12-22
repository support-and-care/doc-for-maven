import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import type { Plugin } from "./catalogue";

export type { Plugin } from "./catalogue";

// Plugin data lives at the repository root so the docs can use it too.
const DATA_FILE = path.join(process.cwd(), "..", "data", "plugins.yaml");

type PluginsFile = {
  plugins: Plugin[];
};

// Reads data/plugins.yaml at build time, so the data is baked into the pages.
// Plugins keep the order of the file.
// Keep the read synchronous: Next.js prerenders sync file reads automatically.
// An async read (fs/promises) would need a "use cache" directive instead.
export function getPlugins(): Plugin[] {
  const data = parse(readFileSync(DATA_FILE, "utf-8")) as PluginsFile;
  return data.plugins ?? [];
}
