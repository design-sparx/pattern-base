// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useStreamingResponse } from "../use-streaming-response";

describe("useStreamingResponse", () => {
  it("starts idle with no signal", () => {
    const { result } = renderHook(() => useStreamingResponse());
    expect(result.current.chunks).toEqual([]);
    expect(result.current.fullText).toBe("");
    expect(result.current.isStreaming).toBe(false);
    expect(result.current.abortSignal).toBeUndefined();
  });

  it("startStream begins streaming with a live abort signal", () => {
    const { result } = renderHook(() => useStreamingResponse());
    act(() => result.current.startStream());
    expect(result.current.isStreaming).toBe(true);
    expect(result.current.abortSignal?.aborted).toBe(false);
  });

  it("accumulates chunks and concatenates their content", () => {
    const { result } = renderHook(() => useStreamingResponse());
    act(() => result.current.startStream());
    act(() => result.current.appendChunk({ content: "Hel", done: false }));
    act(() => result.current.appendChunk({ content: "lo", done: false }));

    expect(result.current.chunks).toHaveLength(2);
    expect(result.current.fullText).toBe("Hello");
    expect(result.current.isStreaming).toBe(true);
  });

  it("stops streaming when a chunk is marked done", () => {
    const { result } = renderHook(() => useStreamingResponse());
    act(() => result.current.startStream());
    act(() => result.current.appendChunk({ content: "bye", done: true }));
    expect(result.current.fullText).toBe("bye");
    expect(result.current.isStreaming).toBe(false);
  });

  it("stopStream aborts the signal and keeps the text received so far", () => {
    const { result } = renderHook(() => useStreamingResponse());
    act(() => result.current.startStream());
    act(() => result.current.appendChunk({ content: "partial", done: false }));
    const signal = result.current.abortSignal;

    act(() => result.current.stopStream());
    expect(signal?.aborted).toBe(true);
    expect(result.current.isStreaming).toBe(false);
    expect(result.current.fullText).toBe("partial");
  });

  it("startStream clears the previous stream", () => {
    const { result } = renderHook(() => useStreamingResponse());
    act(() => result.current.startStream());
    act(() => result.current.appendChunk({ content: "old", done: true }));
    act(() => result.current.startStream());
    expect(result.current.chunks).toEqual([]);
    expect(result.current.fullText).toBe("");
    expect(result.current.isStreaming).toBe(true);
  });

  it("reset clears chunks and text and stops streaming", () => {
    const { result } = renderHook(() => useStreamingResponse());
    act(() => result.current.startStream());
    act(() => result.current.appendChunk({ content: "x", done: false }));
    act(() => result.current.reset());
    expect(result.current.chunks).toEqual([]);
    expect(result.current.fullText).toBe("");
    expect(result.current.isStreaming).toBe(false);
  });

  it("stopStream before startStream does not throw", () => {
    const { result } = renderHook(() => useStreamingResponse());
    expect(() => act(() => result.current.stopStream())).not.toThrow();
  });
});
