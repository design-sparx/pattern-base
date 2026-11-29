import { useCallback, useEffect, useRef, useState } from "react";

import { type GenerationState } from "../types/common";

/**
 * Hook for managing AI generation lifecycle.
 *
 * `startGeneration` returns an `AbortSignal` to pass to `fetch` (or any
 * cancellable work). `cancelGeneration`, `reset`, starting a new run and
 * unmounting all abort the in-flight run, and results reported by an aborted
 * run (`completeGeneration`, `failGeneration`, `updateProgress`) are ignored.
 *
 * @typeParam TResult - type of the value passed to `completeGeneration`.
 */
export function useAIGeneration<TResult = unknown>() {
  const [state, setState] = useState<GenerationState<TResult>>({
    status: "idle",
  });
  const controllerRef = useRef<AbortController | null>(null);

  const isStale = () => controllerRef.current?.signal.aborted === true;

  const startGeneration = useCallback((): AbortSignal => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setState({ status: "generating", progress: 0 });
    return controller.signal;
  }, []);

  const updateProgress = useCallback((progress: number, message?: string) => {
    if (isStale()) return;
    setState((prev) => ({ ...prev, progress, message }));
  }, []);

  const completeGeneration = useCallback((result: TResult) => {
    if (isStale()) return;
    setState({ status: "success", result, progress: 100 });
  }, []);

  const failGeneration = useCallback((error: Error) => {
    if (isStale()) return;
    setState({ status: "error", error });
  }, []);

  const cancelGeneration = useCallback(() => {
    const controller = controllerRef.current;
    if (!controller || controller.signal.aborted) return;
    controller.abort();
    setState((prev) =>
      prev.status === "generating" ? { status: "cancelled" } : prev,
    );
  }, []);

  const reset = useCallback(() => {
    controllerRef.current?.abort();
    setState({ status: "idle" });
  }, []);

  useEffect(
    () => () => {
      controllerRef.current?.abort();
    },
    [],
  );

  return {
    state,
    signal: controllerRef.current?.signal,
    isGenerating: state.status === "generating",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isCancelled: state.status === "cancelled",
    startGeneration,
    updateProgress,
    completeGeneration,
    failGeneration,
    cancelGeneration,
    reset,
  };
}
