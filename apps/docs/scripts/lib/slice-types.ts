import * as ts from "typescript";

/**
 * Copies the named declarations out of the core types source, plus every
 * declaration they reference (transitively), so the result stands alone.
 * Carries the `ReactNode` import when a copied declaration uses it.
 */
export function sliceTypes(coreSource: string, names: string[]): string {
  const sf = ts.createSourceFile(
    "patterns.ts",
    coreSource,
    ts.ScriptTarget.Latest,
    true,
  );

  const declarations = new Map<string, ts.Statement>();
  const imports: ts.ImportDeclaration[] = [];
  for (const statement of sf.statements) {
    if (ts.isImportDeclaration(statement)) imports.push(statement);
    else if (
      ts.isInterfaceDeclaration(statement) ||
      ts.isTypeAliasDeclaration(statement)
    ) {
      declarations.set(statement.name.text, statement);
    }
  }

  const needed = new Set<string>();
  const usedIdentifiers = new Set<string>();
  const visit = (name: string): void => {
    if (needed.has(name)) return;
    const declaration = declarations.get(name);
    if (!declaration) throw new Error(`Type not found in core: ${name}`);
    needed.add(name);
    const walk = (node: ts.Node): void => {
      if (ts.isIdentifier(node)) {
        usedIdentifiers.add(node.text);
        if (declarations.has(node.text) && node.text !== name) {
          visit(node.text);
        }
      }
      ts.forEachChild(node, walk);
    };
    walk(declaration);
  };
  names.forEach(visit);

  const importText = imports
    .filter((imp) => importedNames(imp).some((n) => usedIdentifiers.has(n)))
    .map((imp) => imp.getText(sf));

  const body = sf.statements
    .filter(
      (s): s is ts.InterfaceDeclaration | ts.TypeAliasDeclaration =>
        (ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s)) &&
        needed.has(s.name.text),
    )
    // Leading comments (JSDoc) are part of the statement's full text.
    .map((s) => sf.text.slice(s.getFullStart(), s.end).trim());

  return [...importText, "", ...body.flatMap((b) => [b, ""])]
    .join("\n")
    .replace(/^\n+/, "")
    .replace(/\n+$/, "\n");
}

function importedNames(imp: ts.ImportDeclaration): string[] {
  const bindings = imp.importClause?.namedBindings;
  if (bindings && ts.isNamedImports(bindings)) {
    return bindings.elements.map((e) => e.name.text);
  }
  return imp.importClause?.name ? [imp.importClause.name.text] : [];
}
