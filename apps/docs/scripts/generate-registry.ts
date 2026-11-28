/**
 * Generates the shadcn registry from the implementations in packages/*.
 * Run: pnpm generate-registry (from apps/docs)
 *
 * 1. Builds one registry item per implementation (scripts/lib/registry.ts).
 * 2. Stages the item sources and registry.json under
 *    apps/docs/.registry-build/ (generated, gitignored).
 * 3. Runs `shadcn build` to write static JSON to apps/docs/public/r/.
 * 4. Writes src/data/registry-sources.ts: the same files, for the docs Source
 *    tab (tracked; registry-sources.test.ts fails when it is stale).
 */

import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { buildRegistry } from "./lib/registry";
import { renderRegistrySourcesModule } from "./lib/registry-sources";

const DOCS_DIR = join(import.meta.dirname, "..");
const STAGING_DIR = join(DOCS_DIR, ".registry-build");
const REGISTRY_FILE = join(STAGING_DIR, "registry.json");
const OUTPUT_DIR = join(DOCS_DIR, "public", "r");
const SOURCES_FILE = join(DOCS_DIR, "src", "data", "registry-sources.ts");

const { index, items } = buildRegistry();

rmSync(STAGING_DIR, { recursive: true, force: true });
rmSync(OUTPUT_DIR, { recursive: true, force: true });
mkdirSync(STAGING_DIR, { recursive: true });
for (const item of items) {
  for (const file of item.files) {
    const target = join(STAGING_DIR, file.path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, file.content, "utf-8");
  }
}
writeFileSync(REGISTRY_FILE, `${JSON.stringify(index, null, 2)}\n`, "utf-8");
writeFileSync(SOURCES_FILE, renderRegistrySourcesModule(items), "utf-8");

execFileSync(
  process.execPath,
  [
    join(DOCS_DIR, "node_modules", "shadcn", "dist", "index.js"),
    "build",
    REGISTRY_FILE,
    "--output",
    OUTPUT_DIR,
    "--cwd",
    STAGING_DIR,
  ],
  { stdio: "inherit" },
);

// eslint-disable-next-line no-console
console.log(`Registry items: ${items.map((i) => i.name).join(", ")}`);
