import { describe, expect, it } from "vitest";

import {
  copyAllText,
  copyPasteInstall,
  copyPasteUpdateGuidance,
  dependencyInstallCommand,
  installCommand,
  installNotes,
  REGISTRY_BASE_URL,
  updateCommands,
  usesShadcnCli,
} from "./install-commands";

import { patterns } from "@/data/patterns";
import { registrySources } from "@/data/registry-sources";

const COPY_PASTE_LIBRARIES = ["antd", "mantine"] as const;

describe("usesShadcnCli", () => {
  it("is true for shadcn/ui only", () => {
    expect(usesShadcnCli("shadcn")).toBe(true);
    expect(usesShadcnCli("mantine")).toBe(false);
    expect(usesShadcnCli("antd")).toBe(false);
  });
});

describe("dependencyInstallCommand", () => {
  it("installs exactly the given packages with one npm command", () => {
    expect(
      dependencyInstallCommand([
        "@mantine/core@^9",
        "@mantine/hooks@^9",
        "@tabler/icons-react@^3",
      ]),
    ).toBe(
      'npm install "@mantine/core@^9" "@mantine/hooks@^9" "@tabler/icons-react@^3"',
    );
  });

  it("has no command when there is nothing to install", () => {
    expect(dependencyInstallCommand([])).toBeUndefined();
  });
});

describe("copyAllText", () => {
  it("puts a filename header above each file", () => {
    expect(
      copyAllText([
        { name: "a.tsx", content: "const a = 1;\n" },
        { name: "types.ts", content: "export type T = 1;\n" },
      ]),
    ).toBe("// a.tsx\nconst a = 1;\n\n// types.ts\nexport type T = 1;\n");
  });
});

describe("copyPasteInstall for antd and Mantine", () => {
  it("installs the item's declared dependencies and copies into src/components/patternbase/<pattern>/", () => {
    for (const { id } of patterns) {
      for (const lib of COPY_PASTE_LIBRARIES) {
        const shown = registrySources[id][lib];
        const install = copyPasteInstall(id, shown);
        expect(install.folder).toBe(`src/components/patternbase/${id}/`);
        const packages = (install.dependencyCommand ?? "")
          .split('"')
          .filter((_, index) => index % 2 === 1);
        expect(packages, `${id}-${lib}`).toEqual(shown.dependencies);
        expect(install.copyAll).toBe(copyAllText(shown.files));
      }
    }
  });

  it("shows a Mantine pattern's real packages, e.g. citation", () => {
    const install = copyPasteInstall(
      "citation",
      registrySources.citation.mantine,
    );
    expect(install.dependencyCommand).toMatch(
      /^npm install "@mantine\/core@\^\d+"/,
    );
  });

  it("never shows the shadcn CLI anywhere a Mantine or antd user reads", () => {
    for (const { id } of patterns) {
      for (const lib of COPY_PASTE_LIBRARIES) {
        const install = copyPasteInstall(id, registrySources[id][lib]);
        const shown = [
          install.dependencyCommand,
          install.folder,
          ...installNotes(id, lib),
        ].join("\n");
        expect(shown, `${id}-${lib}`).not.toMatch(/shadcn/i);
      }
    }
  });
});

describe("installNotes", () => {
  it("says shadcn files land per components.json", () => {
    expect(installNotes("citation", "shadcn").join(" ")).toContain(
      "components.json",
    );
  });

  it("mentions the MantineProvider and styles.css setup for Mantine only", () => {
    const mantine = installNotes("citation", "mantine").join(" ");
    expect(mantine).toContain("MantineProvider");
    expect(mantine).toContain("@mantine/core/styles.css");
    expect(installNotes("citation", "antd").join(" ")).not.toContain(
      "MantineProvider",
    );
  });

  it("mentions the dropzone styles for attachments-mantine only", () => {
    expect(installNotes("attachments", "mantine").join(" ")).toContain(
      "@mantine/dropzone/styles.css",
    );
    expect(installNotes("citation", "mantine").join(" ")).not.toContain(
      "dropzone",
    );
    expect(installNotes("attachments", "antd").join(" ")).not.toContain(
      "dropzone",
    );
  });
});

describe("copyPasteUpdateGuidance", () => {
  it("tells antd and Mantine users to compare the Source tab and re-copy, with no CLI", () => {
    const text = copyPasteUpdateGuidance("citation");
    expect(text).toContain("Recent changes");
    expect(text).toContain("Source tab");
    expect(text).toContain("src/components/patternbase/citation/");
    expect(text).not.toMatch(/shadcn|--diff|--overwrite/i);
  });

  it("names the folder a block or screen installs into", () => {
    expect(copyPasteUpdateGuidance("chat-composer", "block")).toContain(
      "src/components/patternbase/blocks/chat-composer/",
    );
    expect(copyPasteUpdateGuidance("chat-assistant", "screen")).toContain(
      "src/components/patternbase/screens/chat-assistant/",
    );
  });
});

describe("updateCommands (shadcn only)", () => {
  it("reviews with --diff and applies with --overwrite", () => {
    expect(updateCommands("citation")).toEqual({
      review:
        "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-shadcn.json --diff",
      apply:
        "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-shadcn.json --overwrite",
    });
  });

  it("extends the install command, so a change of form follows automatically", () => {
    for (const { id } of patterns) {
      const { review, apply } = updateCommands(id);
      expect(review).toBe(`${installCommand(id, "shadcn")} --diff`);
      expect(apply).toBe(`${installCommand(id, "shadcn")} --overwrite`);
    }
  });
});

describe("blocks", () => {
  it("installs a block with the same shadcn command form as a pattern", () => {
    expect(installCommand("chat-composer", "shadcn")).toBe(
      "npx shadcn@latest add https://pattern-base.netlify.app/r/chat-composer-shadcn.json",
    );
  });

  it("copies a block into src/components/patternbase/blocks/<slug>/, with its own packages", () => {
    for (const lib of COPY_PASTE_LIBRARIES) {
      const shown = registrySources["chat-composer"][lib];
      const install = copyPasteInstall("chat-composer", shown, "block");
      expect(install.folder).toBe(
        "src/components/patternbase/blocks/chat-composer/",
      );
      expect(install.copyAll).toBe(copyAllText(shown.files));
      expect(install.dependencyCommand ?? "", lib).toContain(
        shown.dependencies[0],
      );
    }
  });

  it("keeps the Mantine dropzone styles note when a block uses attachments", () => {
    expect(
      installNotes("chat-composer", "mantine", "block", ["attachments"]).join(
        " ",
      ),
    ).toContain("@mantine/dropzone/styles.css");
    expect(
      installNotes("chat-composer", "mantine", "block", ["modes"]).join(" "),
    ).not.toContain("dropzone");
  });

  it("pluralises the count of patterns a shadcn block installs", () => {
    const note = (patterns: string[]) =>
      installNotes("chat-composer", "shadcn", "block", patterns).join(" ");
    expect(note(["modes"])).toContain("The 1 pattern it uses is");
    expect(note(["modes", "attachments"])).toContain(
      "The 2 patterns it uses are",
    );
  });

  it("never shows the shadcn CLI to a Mantine or antd block user", () => {
    for (const lib of COPY_PASTE_LIBRARIES) {
      const install = copyPasteInstall(
        "chat-composer",
        registrySources["chat-composer"][lib],
        "block",
      );
      const shown = [
        install.dependencyCommand,
        install.folder,
        ...installNotes("chat-composer", lib, "block", ["attachments"]),
      ].join("\n");
      expect(shown).not.toMatch(/shadcn/i);
    }
  });
});

describe("screens", () => {
  it("installs a screen with the same shadcn command form as a pattern", () => {
    expect(installCommand("chat-assistant", "shadcn")).toBe(
      "npx shadcn@latest add https://pattern-base.netlify.app/r/chat-assistant-shadcn.json",
    );
  });

  it("copies a screen into src/components/patternbase/screens/<slug>/, with its own packages", () => {
    for (const lib of COPY_PASTE_LIBRARIES) {
      const shown = registrySources["chat-assistant"][lib];
      const install = copyPasteInstall("chat-assistant", shown, "screen");
      expect(install.folder).toBe(
        "src/components/patternbase/screens/chat-assistant/",
      );
      expect(install.copyAll).toBe(copyAllText(shown.files));
      expect(install.dependencyCommand ?? "", lib).toContain(
        shown.dependencies[0],
      );
    }
  });

  it("tells a shadcn user the blocks and their patterns come with it", () => {
    const note = installNotes("chat-assistant", "shadcn", "screen", [
      "attachments",
    ]).join(" ");
    expect(note).toContain("components/patternbase/screens/chat-assistant/");
    expect(note).toMatch(/blocks/);
  });

  it("keeps the Mantine dropzone styles note when a screen's blocks use attachments", () => {
    expect(
      installNotes("chat-assistant", "mantine", "screen", ["attachments"]).join(
        " ",
      ),
    ).toContain("@mantine/dropzone/styles.css");
  });

  it("never shows the shadcn CLI to a Mantine or antd screen user", () => {
    for (const lib of COPY_PASTE_LIBRARIES) {
      const install = copyPasteInstall(
        "chat-assistant",
        registrySources["chat-assistant"][lib],
        "screen",
      );
      const shown = [
        install.dependencyCommand,
        install.folder,
        ...installNotes("chat-assistant", lib, "screen", ["attachments"]),
      ].join("\n");
      expect(shown).not.toMatch(/shadcn/i);
    }
  });
});

describe("installCommand (shadcn only)", () => {
  it("uses the full registry URL form", () => {
    expect(installCommand("citation", "shadcn")).toBe(
      "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-shadcn.json",
    );
  });

  it("is derived from the single base URL", () => {
    expect(REGISTRY_BASE_URL).toBe("https://pattern-base.netlify.app");
  });

  it("has a command for every pattern", () => {
    for (const { id } of patterns) {
      expect(installCommand(id, "shadcn")).toMatch(
        new RegExp(
          `^npx shadcn@latest add https://\\S+/r/${id}-shadcn\\.json$`,
        ),
      );
    }
  });
});
