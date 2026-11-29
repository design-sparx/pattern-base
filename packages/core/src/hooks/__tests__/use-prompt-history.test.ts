// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { usePromptHistory } from "../use-prompt-history";

describe("usePromptHistory", () => {
  it("starts empty with no current entry", () => {
    const { result } = renderHook(() => usePromptHistory());
    expect(result.current.history).toEqual([]);
    expect(result.current.currentEntry).toBeUndefined();
  });

  it("adds entries newest first with an id, timestamp and response", () => {
    const { result } = renderHook(() => usePromptHistory());
    act(() => result.current.addEntry("first", "reply"));
    act(() => result.current.addEntry("second"));

    expect(result.current.history.map((e) => e.prompt)).toEqual([
      "second",
      "first",
    ]);
    const newest = result.current.history[0];
    const oldest = result.current.history[1];
    expect(newest?.response).toBeUndefined();
    expect(oldest?.response).toBe("reply");
    expect(oldest?.timestamp).toBeInstanceOf(Date);
    expect(newest?.id).not.toBe(oldest?.id);
  });

  it("drops the oldest entries beyond maxEntries", () => {
    const { result } = renderHook(() => usePromptHistory(2));
    act(() => result.current.addEntry("a"));
    act(() => result.current.addEntry("b"));
    act(() => result.current.addEntry("c"));
    expect(result.current.history.map((e) => e.prompt)).toEqual(["c", "b"]);
  });

  it("navigates up through older entries and stops at the oldest", () => {
    const { result } = renderHook(() => usePromptHistory());
    act(() => result.current.addEntry("a"));
    act(() => result.current.addEntry("b"));

    act(() => result.current.navigateUp());
    expect(result.current.currentEntry?.prompt).toBe("b");
    act(() => result.current.navigateUp());
    expect(result.current.currentEntry?.prompt).toBe("a");
    act(() => result.current.navigateUp());
    expect(result.current.currentEntry?.prompt).toBe("a");
  });

  it("navigates down and returns to no selection past the newest", () => {
    const { result } = renderHook(() => usePromptHistory());
    act(() => result.current.addEntry("a"));
    act(() => result.current.addEntry("b"));
    act(() => result.current.navigateUp());
    act(() => result.current.navigateUp());

    act(() => result.current.navigateDown());
    expect(result.current.currentEntry?.prompt).toBe("b");
    act(() => result.current.navigateDown());
    expect(result.current.currentEntry).toBeUndefined();
    act(() => result.current.navigateDown());
    expect(result.current.currentEntry).toBeUndefined();
  });

  it("navigating an empty history selects nothing", () => {
    const { result } = renderHook(() => usePromptHistory());
    act(() => result.current.navigateUp());
    expect(result.current.currentEntry).toBeUndefined();
  });

  it("adding an entry resets the navigation position", () => {
    const { result } = renderHook(() => usePromptHistory());
    act(() => result.current.addEntry("a"));
    act(() => result.current.navigateUp());
    expect(result.current.currentEntry?.prompt).toBe("a");

    act(() => result.current.addEntry("b"));
    expect(result.current.currentEntry).toBeUndefined();
  });

  it("clear empties history and resets navigation", () => {
    const { result } = renderHook(() => usePromptHistory());
    act(() => result.current.addEntry("a"));
    act(() => result.current.navigateUp());
    act(() => result.current.clear());
    expect(result.current.history).toEqual([]);
    expect(result.current.currentEntry).toBeUndefined();
  });
});
