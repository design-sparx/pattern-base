import { describe, expect, it } from "vitest";

import {
  installCommand,
  installerNote,
  installNotes,
  REGISTRY_BASE_URL,
  updateCommands,
} from "./install-commands";

import { patterns } from "@/data/patterns";
import { FRAMEWORKS } from "@/lib/workbench-params";

describe("installNotes", () => {
  it("explains that the shadcn CLI is only the installer for antd and Mantine", () => {
    for (const lib of ["antd", "mantine"] as const) {
      const notes = installNotes("citation", lib);
      expect(notes[0]).toContain("shadcn CLI");
      expect(notes[0]).toContain("Tailwind");
      expect(notes[0]).toContain("components.json");
    }
  });

  it("does not add the installer note for shadcn, which really uses shadcn", () => {
    expect(installNotes("citation", "shadcn").join(" ")).not.toContain(
      "only the installer",
    );
  });

  it("exposes the installer note for the updates section", () => {
    expect(installerNote("mantine")).toBe(
      installNotes("citation", "mantine")[0],
    );
    expect(installerNote("antd")).toBe(installNotes("citation", "antd")[0]);
    expect(installerNote("shadcn")).toBeUndefined();
  });

  it("says antd and Mantine items land in src/components/patternbase/<pattern>/", () => {
    for (const lib of ["antd", "mantine"] as const) {
      expect(installNotes("citation", lib).join(" ")).toContain(
        "src/components/patternbase/citation/",
      );
    }
  });

  it("mentions the MantineProvider setup for Mantine only", () => {
    expect(installNotes("citation", "mantine").join(" ")).toContain(
      "MantineProvider",
    );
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

describe("updateCommands", () => {
  it("reviews with --diff and applies with --overwrite, per UI library", () => {
    expect(updateCommands("citation", "mantine")).toEqual({
      review:
        "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-mantine.json --diff",
      apply:
        "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-mantine.json --overwrite",
    });
  });

  it("extends the install command, so a change of form follows automatically", () => {
    for (const { id } of patterns) {
      for (const uiLibrary of FRAMEWORKS) {
        const { review, apply } = updateCommands(id, uiLibrary);
        expect(review).toBe(`${installCommand(id, uiLibrary)} --diff`);
        expect(apply).toBe(`${installCommand(id, uiLibrary)} --overwrite`);
      }
    }
  });
});

describe("installCommand", () => {
  it("uses the full registry URL form for every UI library", () => {
    expect(installCommand("citation", "shadcn")).toBe(
      "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-shadcn.json",
    );
    expect(installCommand("citation", "antd")).toBe(
      "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-antd.json",
    );
    expect(installCommand("citation", "mantine")).toBe(
      "npx shadcn@latest add https://pattern-base.netlify.app/r/citation-mantine.json",
    );
  });

  it("is derived from the single base URL", () => {
    expect(REGISTRY_BASE_URL).toBe("https://pattern-base.netlify.app");
  });

  it("has a command per UI library for every pattern", () => {
    for (const { id } of patterns) {
      for (const uiLibrary of FRAMEWORKS) {
        expect(installCommand(id, uiLibrary)).toMatch(
          new RegExp(
            `^npx shadcn@latest add https://\\S+/r/${id}-${uiLibrary}\\.json$`,
          ),
        );
      }
    }
  });
});
