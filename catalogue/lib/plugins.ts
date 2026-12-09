import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

// Plugin data lives at the repository root so the docs can use it too.
const DATA_DIR = path.join(process.cwd(), "..", "data", "plugins");

export type Plugin = {
  name: string;
  summary: string;
  task: string;
  maintainer: string;
  version: string;
  docs: string;
  source: string;
};

// Reads data/plugins/*.yaml at build time, so the data is baked into the pages.
// Keep the reads synchronous: Next.js prerenders sync file reads automatically.
// An async read (fs/promises) would need a "use cache" directive instead.
export function getPlugins(): Plugin[] {
  return readdirSync(DATA_DIR)
    .filter((file) => file.endsWith(".yaml"))
    .sort()
    .map((file) => parse(readFileSync(path.join(DATA_DIR, file), "utf-8")) as Plugin);
}
