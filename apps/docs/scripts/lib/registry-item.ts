import * as ts from "typescript";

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

export interface RegistryItemRequest {
  patternId: string;
  uiLibrary: UiLibrary;
}

const CORE_MODULE = "@patternbase/core";
const SHADCN_PRIMITIVE = /^@\/components\/ui\/([^/]+)$/;
/** Provided by the target app, never declared as a dependency. */
const PROVIDED_MODULES = new Set(["react", "react-dom", "@/lib/utils"]);

export function itemName({ patternId, uiLibrary }: RegistryItemRequest) {
  return `${patternId}-${uiLibrary}`;
}

/** Builds the single registry item for one implementation. */
export function buildRegistryItem(request: RegistryItemRequest): RegistryItem {
  const { patternId, uiLibrary } = request;
  const source = readImplementationSource(uiLibrary, patternId);
  const analysis = analyzeImports(source);

  const implementation = `"use client";\n\n${rewriteCoreImports(source, analysis)}`;
  const types = sliceTypes(readCoreTypesSource(), analysis.coreTypeNames);

  const dir = `registry/${uiLibrary}/${patternId}`;
  const files: RegistryItemFile[] = [
    { name: `${patternId}.tsx`, content: implementation },
    { name: "types.ts", content: types },
  ].map(({ name, content }) => ({
    path: `${dir}/${name}`,
    ...fileKind(uiLibrary, patternId, name),
    content,
  }));

  const item: RegistryItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: itemName(request),
    type: uiLibrary === "shadcn" ? "registry:component" : "registry:item",
    title: `${patternId} (${uiLibrary})`,
    description: `${patternId} pattern for ${uiLibrary}.`,
    dependencies: npmDependencies(uiLibrary, analysis.packages),
    files,
  };
  if (uiLibrary === "shadcn" && analysis.primitives.length > 0) {
    item.registryDependencies = analysis.primitives;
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
  patternId: string,
  fileName: string,
): Pick<RegistryItemFile, "type" | "target"> {
  if (uiLibrary === "shadcn") {
    return {
      type: "registry:component",
      target: `components/patternbase/${patternId}/${fileName}`,
    };
  }
  return {
    type: "registry:file",
    target: `~/src/components/patternbase/${patternId}/${fileName}`,
  };
}

interface ImportAnalysis {
  coreTypeNames: string[];
  /** Source range of the `@patternbase/core` module specifier literals. */
  coreSpecifiers: { start: number; end: number }[];
  primitives: string[];
  packages: string[];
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
