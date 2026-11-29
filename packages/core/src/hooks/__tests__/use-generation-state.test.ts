// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useGenerationState } from "../use-generation-state";

describe("useGenerationState", () => {
  it("starts idle", () => {
    const { result } = renderHook(() => useGenerationState());
    expect(result.current.state).toEqual({ status: "idle" });
  });

  it("merges an initial state over the idle default", () => {
    const { result } = renderHook(() =>
      useGenerationState({ status: "generating", message: "Thinking" }),
    );
    expect(result.current.state).toEqual({
      status: "generating",
      message: "Thinking",
    });
  });

  it("setGenerating records the optional message", () => {
    const { result } = renderHook(() => useGenerationState());
    act(() => result.current.setGenerating("Working"));
    expect(result.current.state).toEqual({
      status: "generating",
      message: "Working",
    });
  });

  it("setSuccess stores the result", () => {
    const { result } = renderHook(() => useGenerationState());
    act(() => result.current.setSuccess({ text: "done" }));
    expect(result.current.state).toEqual({
      status: "success",
      result: { text: "done" },
    });
  });

  it("setError stores the error", () => {
    const { result } = renderHook(() => useGenerationState());
    const error = new Error("boom");
    act(() => result.current.setError(error));
    expect(result.current.state).toEqual({ status: "error", error });
  });

  it("setIdle clears a previous result", () => {
    const { result } = renderHook(() => useGenerationState());
    act(() => result.current.setSuccess("x"));
    act(() => result.current.setIdle());
    expect(result.current.state).toEqual({ status: "idle" });
  });

  it("keeps stable setters across renders", () => {
    const { result } = renderHook(() => useGenerationState());
    const { setIdle, setGenerating, setSuccess, setError } = result.current;
    act(() => result.current.setGenerating());
    expect(result.current.setIdle).toBe(setIdle);
    expect(result.current.setGenerating).toBe(setGenerating);
    expect(result.current.setSuccess).toBe(setSuccess);
    expect(result.current.setError).toBe(setError);
  });
});
