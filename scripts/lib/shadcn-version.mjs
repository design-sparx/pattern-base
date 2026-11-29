import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..", "..");

/**
 * The shadcn CLI version the docs app resolves in pnpm-lock.yaml. The smoke
 * test installs this exact version, so the consumer CLI and the `shadcn build`
 * that generates the registry cannot drift apart.
 */
export function readShadcnVersion(
  lockfile = readFileSync(join(ROOT, "pnpm-lock.yaml"), "utf-8"),
) {
  const importer = /^ {2}apps\/docs:\r?\n([\s\S]*?)(?=^ {0,2}\S|$(?![\s\S]))/m.exec(lockfile);
  const entry = importer
    ? /^ {6}shadcn:\r?\n {8}specifier: .*\r?\n {8}version: (\d+\.\d+\.\d+)/m.exec(
        importer[1],
      )
    : null;
  if (!entry) {
    throw new Error("shadcn is not resolved for apps/docs in pnpm-lock.yaml");
  }
  return entry[1];
}
