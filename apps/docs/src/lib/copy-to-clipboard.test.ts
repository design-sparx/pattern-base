import { afterEach, describe, expect, it, vi } from "vitest";

import { copyToClipboard } from "./copy-to-clipboard";

function stubDocument(execCommand: (cmd: string) => boolean) {
  const textarea = {
    value: "",
    style: {} as Record<string, string>,
    setAttribute: vi.fn(),
    focus: vi.fn(),
    select: vi.fn(),
    remove: vi.fn(),
  };
  vi.stubGlobal("document", {
    createElement: vi.fn(() => textarea),
    body: { appendChild: vi.fn() },
    execCommand: vi.fn(execCommand),
  });
  return textarea;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("copyToClipboard", () => {
  it("returns true when the async clipboard succeeds", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    await expect(copyToClipboard("hello")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello");
  });

  it("falls back to execCommand when the async clipboard rejects", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const textarea = stubDocument(() => true);

    await expect(copyToClipboard("hello")).resolves.toBe(true);
    expect(textarea.value).toBe("hello");
    expect(textarea.remove).toHaveBeenCalled();
  });

  it("falls back to execCommand when the clipboard API is unavailable", async () => {
    vi.stubGlobal("navigator", {});
    stubDocument(() => true);

    await expect(copyToClipboard("hello")).resolves.toBe(true);
  });

  it("resolves false instead of rejecting when every strategy fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    stubDocument(() => false);

    await expect(copyToClipboard("hello")).resolves.toBe(false);
  });
});
