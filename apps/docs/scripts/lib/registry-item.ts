import * as ts from "typescript";

import { REGISTRY_BASE_URL } from "../../src/lib/install-commands";
import {
  readCoreTypesSource,
  readImplementationSource,
  readPackageDependencyRanges,
  type UiLibrary,
} from "./sources";
import { sliceTypes } from "./slice-types";

export interface RegistryItemFile {
  /** Path of the staged source file, relative to the docs app. */
  path: string;
  type: "registry:component" | "registry:file";
  target?: string;
  content: string;
}

export interface RegistryItem {
  $schema: "https://ui.shadcn.com/schema/registry-item.json";
  name: string;
  type: "registry:component" | "registry:item";
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: RegistryItemFile[];
}

export interface PatternItemRequest {
  patternId: string;
  uiLibrary: UiLibrary;
}

export interface BlockItemRequest {
  blockSlug: string;
  /** The pattern ids the block declares. Must equal what it imports. */
  patterns: readonly string[];
  uiLibrary: UiLibrary;
}

export type RegistryItemRequest = PatternItemRequest | BlockItemRequest;

export function isBlockRequest(
  request: RegistryItemRequest,
): request is BlockItemRequest {
  return "blockSlug" in request;
}

const CORE_MODULE = "@patternbase/core";
const SHADCN_PRIMITIVE = /^@\/components\/ui\/([^/]+)$/;
/** `../../<pattern>/<pattern>`: how a block imports a pattern. */
const PATTERN_IMPORT = /^\.\.\/\.\.\/([^/]+)\/\1$/;
/** Provided by the target app, never declared as a dependency. */
const PROVIDED_MODULES = new Set(["react", "react-dom", "@/lib/utils"]);

/** The pattern id or block slug the request is for. */
export function requestSlug(request: RegistryItemRequest): string {
  return isBlockRequest(request) ? request.blockSlug : request.patternId;
}

export function itemName(request: RegistryItemRequest) {
  return `${requestSlug(request)}-${request.uiLibrary}`;
}

/** Builds the single registry item for one implementation. */
export function buildRegistryItem(request: RegistryItemRequest): RegistryItem {
  const { uiLibrary } = request;
  const slug = requestSlug(request);
  const isBlock = isBlockRequest(request);
  const source = readImplementationSource(
    uiLibrary,
    slug,
    isBlock ? "block" : "pattern",
  );
  const analysis = analyzeImports(source);
  if (isBlock) assertDeclaredPatterns(request, analysis.patterns);

  const implementation = `"use client";\n\n${rewriteCoreImports(source, analysis)}`;
  const types = sliceTypes(readCoreTypesSource(), analysis.coreTypeNames);

  // Staged next to the install layout, so a block's relative pattern imports
  // resolve between staged items as they do in the user's app.
  const folder = isBlock ? `blocks/${slug}` : slug;
  const files: RegistryItemFile[] = [
    { name: `${slug}.tsx`, content: implementation },
    { name: "types.ts", content: types },
  ].map(({ name, content }) => ({
    path: `registry/${uiLibrary}/${folder}/${name}`,
    ...fileKind(uiLibrary, `${folder}/${name}`),
    content,
  }));

  const item: RegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: itemName(request),
    type: uiLibrary === "shadcn" ? "registry:component" : "registry:item",
    title: `${slug} (${uiLibrary})`,
    description: `${slug} ${isBlock ? "block" : "pattern"} for ${uiLibrary}.`,
    dependencies: npmDependencies(uiLibrary, analysis.packages),
    files,
  };
  if (uiLibrary === "shadcn") {
    const registryDependencies = [
      ...analysis.primitives,
      ...(isBlock ? request.patterns.map(patternItemUrl) : []),
    ];
    if (registryDependencies.length > 0) {
      item.registryDependencies = registryDependencies;
    }
  }
  return item;
}

/**
 * shadcn items are normal items: the CLI places them and rewrites aliases.
 * antd and Mantine items are universal: every file is `registry:file` with an
 * explicit target, so no `components.json` or Tailwind is needed.
 */
function fileKind(
  uiLibrary: UiLibrary,
  /** Path under `components/patternbase/`: `<pattern>/<file>` or `blocks/<slug>/<file>`. */
  installPath: string,
): Pick<RegistryItemFile, "type" | "target"> {
  if (uiLibrary === "shadcn") {
    return {
      type: "registry:component",
      target: `components/patternbase/${installPath}`,
    };
  }
  return {
    type: "registry:file",
    target: `~/src/components/patternbase/${installPath}`,
  };
}

/** A pattern's shadcn item, by the same URL the install command uses. */
function patternItemUrl(patternId: string): string {
  return `${REGISTRY_BASE_URL}/r/${patternId}-shadcn.json`;
}

/** The "patterns used" a block declares must equal what its source imports. */
function assertDeclaredPatterns(
  { blockSlug, uiLibrary, patterns }: BlockItemRequest,
  imported: string[],
): void {
  const missing = patterns.filter((id) => !imported.includes(id));
  const undeclared = imported.filter((id) => !patterns.includes(id));
  if (missing.length === 0 && undeclared.length === 0) return;
  throw new Error(
    [
      `Block ${blockSlug} (${uiLibrary}) declares patterns that do not match its imports:`,
      missing.length > 0
        ? `  declared but not imported: ${missing.join(", ")}`
        : "",
      undeclared.length > 0
        ? `  imported but not declared: ${undeclared.join(", ")}`
        : "",
    ]
      .filter(Boolean)
      .join("\n"),
  );
}

interface ImportAnalysis {
  coreTypeNames: string[];
  /** Source range of the `@patternbase/core` module specifier literals. */
  coreSpecifiers: { start: number; end: number }[];
  primitives: string[];
  packages: string[];
  /** Pattern ids imported as `../../<pattern>/<pattern>` (blocks only). */
  patterns: string[];
}

function analyzeImports(source: string): ImportAnalysis {
  const sf = ts.createSourceFile(
    "impl.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const analysis: ImportAnalysis = {
    coreTypeNames: [],
    coreSpecifiers: [],
    primitives: [],
    packages: [],
    patterns: [],
  };
  const addUnique = (list: string[], value: string) => {
    if (!list.includes(value)) list.push(value);
  };

  for (const statement of sf.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const specifier = (statement.moduleSpecifier as ts.StringLiteral).text;
    let primitive: RegExpExecArray | null;

    if (specifier === CORE_MODULE) {
      const bindings = statement.importClause?.namedBindings;
      if (bindings && ts.isNamedImports(bindings)) {
        for (const el of bindings.elements) {
          addUnique(analysis.coreTypeNames, (el.propertyName ?? el.name).text);
        }
      }
      analysis.coreSpecifiers.push({
        start: statement.moduleSpecifier.getStart(sf),
        end: statement.moduleSpecifier.end,
      });
    } else if ((primitive = SHADCN_PRIMITIVE.exec(specifier))) {
      addUnique(analysis.primitives, primitive[1]);
    } else if ((primitive = PATTERN_IMPORT.exec(specifier))) {
      // A variant part is a named export of its pattern's file: it counts as the pattern.
      addUnique(analysis.patterns, primitive[1]);
    } else if (!specifier.startsWith(".") && !PROVIDED_MODULES.has(specifier)) {
      if (specifier.startsWith("@/")) {
        throw new Error(`Unsupported app alias import: ${specifier}`);
      }
      addUnique(analysis.packages, packageName(specifier));
    }
  }
  return analysis;
}

function rewriteCoreImports(source: string, analysis: ImportAnalysis): string {
  return [...analysis.coreSpecifiers]
    .sort((a, b) => b.start - a.start)
    .reduce(
      (text, { start, end }) =>
        `${text.slice(0, start)}"./types"${text.slice(end)}`,
      source,
    );
}

function packageName(specifier: string): string {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

/**
 * `name@range` from the range the UI library package itself pins. Universal
 * items install into apps we don't control, so they get the major only
 * (`antd@^6`): any compatible minor the app already has satisfies it.
 */
function npmDependencies(uiLibrary: UiLibrary, packages: string[]): string[] {
  const ranges = readPackageDependencyRanges(uiLibrary);
  return packages.sort().map((name) => {
    const range = ranges[name];
    if (!range) {
      throw new Error(
        `${uiLibrary} imports "${name}" but packages/${uiLibrary}/package.json does not declare it`,
      );
    }
    return `${name}@${uiLibrary === "shadcn" ? range : majorRange(name, range)}`;
  });
}

function majorRange(name: string, range: string): string {
  const major = /^[\^~]?(\d+)\./.exec(range)?.[1];
  if (!major) throw new Error(`Cannot pin "${name}@${range}" to a major`);
  return `^${major}`;
}
