import { useEffect, useRef, type RefObject } from "react";

/** `/` focuses the search input; `Escape` in it clears the query and blurs. */
export function useToolbarShortcuts(
  inputRef: RefObject<HTMLInputElement | null>,
  onClear: () => void,
) {
  // Callers pass inline closures; a ref keeps the listener attached once.
  const onClearRef = useRef(onClear);
  useEffect(() => {
    onClearRef.current = onClear;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const editing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable;

      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !editing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        e.preventDefault();
        inputRef.current?.blur();
        onClearRef.current();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [inputRef]);
}
