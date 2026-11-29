// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useAIGeneration } from "../use-ai-generation";

describe("useAIGeneration", () => {
  it("starts idle", () => {
    const { result } = renderHook(() => useAIGeneration());
    expect(result.current.state.status).toBe("idle");
    expect(result.current.signal).toBeUndefined();
  });

  it("returns an abort signal from startGeneration", () => {
    const { result } = renderHook(() => useAIGeneration());
    let signal!: AbortSignal;
    act(() => {
      signal = result.current.startGeneration();
    });
    expect(result.current.isGenerating).toBe(true);
    expect(signal.aborted).toBe(false);
    expect(result.current.signal).toBe(signal);
  });

  it("cancelGeneration aborts the signal and marks the run cancelled", () => {
    const { result } = renderHook(() => useAIGeneration());
    let signal!: AbortSignal;
    act(() => {
      signal = result.current.startGeneration();
    });
    act(() => {
      result.current.cancelGeneration();
    });
    expect(signal.aborted).toBe(true);
    expect(result.current.state.status).toBe("cancelled");
    expect(result.current.isCancelled).toBe(true);
    expect(result.current.isGenerating).toBe(false);
  });

  it("ignores results that arrive after cancellation", () => {
    const { result } = renderHook(() => useAIGeneration<string>());
    act(() => {
      result.current.startGeneration();
    });
    act(() => {
      result.current.cancelGeneration();
    });
    act(() => {
      result.current.completeGeneration("late");
      result.current.failGeneration(new Error("late"));
      result.current.updateProgress(50);
    });
    expect(result.current.state.status).toBe("cancelled");
    expect(result.current.state.result).toBeUndefined();
  });

  it("starting a new run aborts the previous one and accepts the new result", () => {
    const { result } = renderHook(() => useAIGeneration<string>());
    let first!: AbortSignal;
    let second!: AbortSignal;
    act(() => {
      first = result.current.startGeneration();
    });
    act(() => {
      second = result.current.startGeneration();
    });
    expect(first.aborted).toBe(true);
    expect(second.aborted).toBe(false);
    act(() => {
      result.current.completeGeneration("done");
    });
    expect(result.current.state.result).toBe("done");
    expect(result.current.isSuccess).toBe(true);
  });

  it("cancelGeneration is a no-op unless generating", () => {
    const { result } = renderHook(() => useAIGeneration());
    act(() => {
      result.current.cancelGeneration();
    });
    expect(result.current.state.status).toBe("idle");
  });

  it("reset aborts an in-flight run", () => {
    const { result } = renderHook(() => useAIGeneration());
    let signal!: AbortSignal;
    act(() => {
      signal = result.current.startGeneration();
    });
    act(() => {
      result.current.reset();
    });
    expect(signal.aborted).toBe(true);
    expect(result.current.state.status).toBe("idle");
  });

  it("aborts the in-flight run on unmount", () => {
    const { result, unmount } = renderHook(() => useAIGeneration());
    let signal!: AbortSignal;
    act(() => {
      signal = result.current.startGeneration();
    });
    unmount();
    expect(signal.aborted).toBe(true);
  });

  it("types the result via the generic parameter", () => {
    const { result } = renderHook(() => useAIGeneration<{ text: string }>());
    act(() => {
      result.current.startGeneration();
      result.current.completeGeneration({ text: "hi" });
    });
    expect(result.current.state.result?.text).toBe("hi");
  });
});
