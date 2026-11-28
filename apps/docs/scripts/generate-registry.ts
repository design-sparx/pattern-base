/**
 * Generates the shadcn registry from the implementations in packages/*.
 * Run: pnpm generate-registry (from apps/docs)
 *
 * 1. Builds one registry item per implementation (scripts/lib/registry.ts).
 * 2. Stages the item sources and registry.json under
 *    apps/docs/.registry-build/ (generated, gitignored).
 * 3. Runs `shadcn build` into a temp dir, then swaps it over
 *    apps/docs/public/r/, so a failed build keeps the previous output.
 * 4. Writes src/data/registry-sources.ts last: the same files, for the docs
 *    Source tab (tracked; registry-sources.test.ts fails when it is stale).
 */

import { execFileSync } from "node:child_process";
import { join } from "node:path";

import { generateRegistry } from "./lib/generate";
import { buildRegistry } from "./lib/registry";

const DOCS_DIR = join(import.meta.dirname, "..");

const registry = buildRegistry();

generateRegistry({
  docsDir: DOCS_DIR,
  ...registry,
  runBuild: ({ registryFile, outputDir, cwd }) => {
    execFileSync(
      process.execPath,
      [
        join(DOCS_DIR, "node_modules", "shadcn", "dist", "index.js"),
        "build",
        registryFile,
        "--output",
        outputDir,
        "--cwd",
        cwd,
      ],
      { stdio: "inherit" },
    );
  },
});

// eslint-disable-next-line no-console
console.log(`Registry items: ${registry.items.map((i) => i.name).join(", ")}`);
