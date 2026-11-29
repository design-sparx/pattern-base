import { act, type RefObject } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useToolbarShortcuts } from "./use-toolbar-shortcuts";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function Harness({
  inputRef,
  onClear,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  onClear: () => void;
}) {
  useToolbarShortcuts(inputRef, onClear);
  return null;
}

describe("useToolbarShortcuts", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls the latest onClear on Escape without re-attaching the listener on rerender", () => {
    const addSpy = vi.spyOn(document, "addEventListener");
    const input = document.createElement("input");
    document.body.append(input);
    input.focus();
    const inputRef = { current: input };
    const first = vi.fn();
    const second = vi.fn();
    const root = createRoot(document.createElement("div"));

    act(() => {
      root.render(<Harness inputRef={inputRef} onClear={first} />);
    });
    act(() => {
      root.render(<Harness inputRef={inputRef} onClear={second} />);
    });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));

    const keydownAdds = addSpy.mock.calls.filter(
      ([type]) => type === "keydown",
    );
    expect(keydownAdds).toHaveLength(1);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);

    act(() => {
      root.unmount();
    });
    input.remove();
  });
});
