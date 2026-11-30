#!/usr/bin/env node
/**
 * Registry install smoke test (ticket #67).
 *
 * Serves the generated registry (apps/docs/public/r) over HTTP, then for each
 * fixture app in fixtures/: copies it to a temp dir, installs its locked
 * dependencies with npm, runs `shadcn add <item urls> -y` the way a consumer
 * would, checks the files landed under src/components/patternbase/<pattern>/,
 * and type-checks the app. Any failing step fails the run.
 *
 * Prerequisite: `pnpm --filter @patternbase/docs generate-registry`.
 *
 * Usage: node scripts/smoke-test-registry.mjs [options]
 *   --fixture <a,b>      fixtures to run (default: all)
 *   --items <a,b>        pattern ids, block or screen slugs to install (default:
 *                        citation,disclosure,follow-up,attachments,color,action-plan,chat-composer,chat-assistant);
 *                        each becomes <id>-<ui library of the fixture>
 *   --registry-dir <dir> registry output to serve (default: apps/docs/public/r)
 *   --port <n>           port to serve on (default: any free port)
 *   --keep               keep the temp apps for inspection
 *   --poison <id>        negative control: serve <id> with a leftover
 *                        `@patternbase/core` import appended
 *   --expect-failure     pass only if type-check fails on `@patternbase/core`;
 *                        use with --poison to prove a broken item is caught
 */

import { spawn } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";

import { readShadcnVersion } from "./lib/shadcn-version.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const FIXTURES_DIR = join(ROOT, "fixtures");
// The shadcn version the docs app resolves in pnpm-lock.yaml, single source.
const SHADCN_VERSION = readShadcnVersion();
// One item per distinct import shape: citation/disclosure/follow-up (core
// layout), attachments (@mantine/dropzone, antd icons), color (shadcn `cn` via
// @/lib/utils plus several @/components/ui primitives), action-plan (icon
// libraries), chat-composer (a block: its pattern items install with it, and
// it imports them from their own folders), chat-assistant (a screen: its block
// items, and their patterns, install with it).
const DEFAULT_ITEMS = [
  "citation",
  "disclosure",
  "follow-up",
  "attachments",
  "color",
  "action-plan",
  "chat-composer",
  "chat-assistant",
];

/** fixture directory -> UI library suffix of its registry items */
const FIXTURES = {
  "vite-mantine": "mantine",
  "next-antd": "antd",
  "next-shadcn": "shadcn",
};

const { values: opts } = parseArgs({
  options: {
    fixture: { type: "string" },
    items: { type: "string" },
    "registry-dir": {
      type: "string",
      default: join(ROOT, "apps", "docs", "public", "r"),
    },
    port: { type: "string", default: "0" },
    keep: { type: "boolean", default: false },
    poison: { type: "string" },
    "expect-failure": { type: "boolean", default: false },
  },
});

const fixtures = opts.fixture ? opts.fixture.split(",") : Object.keys(FIXTURES);
const items = opts.items ? opts.items.split(",") : DEFAULT_ITEMS;
const registryDir = resolve(opts["registry-dir"]);

for (const fixture of fixtures) {
  if (!(fixture in FIXTURES)) {
    fail(`unknown fixture "${fixture}" (known: ${Object.keys(FIXTURES).join(", ")})`);
  }
}
if (!existsSync(join(registryDir, "citation-shadcn.json"))) {
  fail(`no registry at ${registryDir}; run "pnpm --filter @patternbase/docs generate-registry" first`);
}

function fail(message) {
  console.error(`smoke-test-registry: ${message}`);
  process.exit(1);
}

// Items name their dependencies by the URL the registry was generated for: it
// is the generated registry's `homepage`, so there is one source for it.
const PUBLISHED_BASE_URL = readPublishedBaseUrl();

function readPublishedBaseUrl() {
  const { homepage } = JSON.parse(
    readFileSync(join(registryDir, "registry.json"), "utf-8"),
  );
  if (!homepage) fail(`${registryDir}/registry.json has no homepage`);
  return homepage;
}

/** Runs a command, streaming its output, and resolves with the combined output. */
function run(label, command, args, cwd) {
  console.log(`
> [${label}] ${command} ${args.join(" ")}`);
  return new Promise((resolveRun) => {
    const child = spawn(command, args, {
      cwd,
      shell: process.platform === "win32",
      stdio: ["ignore", "pipe", "pipe"],
    });
    let output = "";
    const collect = (stream, sink) =>
      stream.on("data", (chunk) => {
        output += chunk;
        sink.write(chunk);
      });
    collect(child.stdout, process.stdout);
    collect(child.stderr, process.stderr);
    child.on("close", (code) => resolveRun({ ok: code === 0, output }));
  });
}

function serve(port) {
  const server = createServer((req, res) => {
    const name = basename((req.url ?? "").split("?")[0]);
    const file = join(registryDir, name);
    if (!name.endsWith(".json") || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    let body = readFileSync(file, "utf-8");
    if (opts.poison && name.startsWith(`${opts.poison}-`)) {
      const item = JSON.parse(body);
      item.files[0].content += '\nexport * from "@patternbase/core";\n';
      body = JSON.stringify(item);
    }
    // Items name their dependencies by published URL: serve them from here.
    body = body.replaceAll(PUBLISHED_BASE_URL, `http://127.0.0.1:${server.address().port}`);
    res.writeHead(200, { "content-type": "application/json" }).end(body);
  });
  return new Promise((resolveServer) => {
    server.listen(Number(port), "127.0.0.1", () => resolveServer(server));
  });
}

/**
 * Every item an item needs, read from its shadcn item's registryDependencies
 * and followed transitively: a screen's blocks, and those blocks' patterns.
 * Only the shadcn CLI follows registryDependencies; antd and Mantine items are
 * copy-paste, so for them the smoke test installs these explicitly.
 */
function dependenciesOf(id, seen = new Set()) {
  const file = join(registryDir, `${id}-shadcn.json`);
  if (!existsSync(file)) return [];
  const { registryDependencies = [] } = JSON.parse(readFileSync(file, "utf-8"));
  const direct = registryDependencies
    .filter((dep) => dep.startsWith(PUBLISHED_BASE_URL))
    .map((dep) => basename(dep).replace(/-shadcn\.json$/, ""))
    .filter((dep) => !seen.has(dep));
  for (const dep of direct) seen.add(dep);
  return [...direct, ...direct.flatMap((dep) => dependenciesOf(dep, seen))];
}

async function smokeFixture(fixture, baseUrl) {
  const library = FIXTURES[fixture];
  const installItems =
    library === "shadcn"
      ? items
      : [...new Set([...items, ...items.flatMap((id) => dependenciesOf(id))])];
  const dir = mkdtempSync(join(tmpdir(), `pb-smoke-${fixture}-`));
  const log = (step) => console.log(`\n=== ${fixture}: ${step}`);
  try {
    cpSync(join(FIXTURES_DIR, fixture), dir, {
      recursive: true,
      filter: (src) => !/[\\/](node_modules|\.next)([\\/]|$)/.test(src),
    });

    log("npm ci");
    if (!(await run(fixture, "npm", ["ci", "--no-audit", "--no-fund"], dir)).ok) {
      return "npm ci failed";
    }

    log(`shadcn add ${installItems.join(", ")}`);
    const urls = installItems.map((id) => `${baseUrl}/r/${id}-${library}.json`);
    const add = await run(
      fixture,
      "npx",
      ["--yes", `shadcn@${SHADCN_VERSION}`, "add", ...urls, "-y", "--cwd", "."],
      dir,
    );
    if (!add.ok) return "shadcn add failed";

    for (const id of installItems) {
      const root = join(dir, "src", "components", "patternbase");
      // A block lands under blocks/<slug>/, a screen under screens/<slug>/, a pattern under <pattern>/.
      if (
        !["", "blocks", "screens"].some((folder) =>
          existsSync(join(root, folder, id)),
        )
      ) {
        return `item ${id} did not land in src/components/patternbase/ (${id}/, blocks/${id}/ or screens/${id}/)`;
      }
    }

    log("type-check");
    const check = await run(fixture, "npm", ["run", "type-check"], dir);
    if (!check.ok) {
      return opts["expect-failure"] && /@patternbase\/core/.test(check.output)
        ? null
        : "type-check failed";
    }
    return opts["expect-failure"]
      ? "expected the type-check to fail on @patternbase/core, but it passed"
      : null;
  } finally {
    if (opts.keep) console.log(`kept ${dir}`);
    else rmSync(dir, { recursive: true, force: true });
  }
}

const server = await serve(opts.port);
const baseUrl = `http://127.0.0.1:${server.address().port}`;
console.log(`serving ${registryDir} at ${baseUrl}/r/`);

const failures = [];
try {
  for (const fixture of fixtures) {
    const problem = await smokeFixture(fixture, baseUrl);
    console.log(`\n${problem ? "FAIL" : "PASS"} ${fixture}${problem ? `: ${problem}` : ""}`);
    if (problem) failures.push(fixture);
  }
} finally {
  server.close();
}

if (failures.length > 0) fail(`failed: ${failures.join(", ")}`);
console.log(`\nsmoke-test-registry: ${fixtures.length} fixture(s) passed`);
