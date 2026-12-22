import * as React from "react";

/**
 * Arrow-key and Enter handling for a listbox driven from a text input
 * (the aria-activedescendant pattern). Shared by Combobox and Autocomplete.
 */
export function useActiveOption<T extends { value: string; disabled?: boolean }>(
  items: T[],
  onSelect: (item: T) => void
) {
  // Kept by value, so the highlight follows its option when the list changes.
  const [activeValue, setActiveValue] = React.useState<string>();
  const active = items.findIndex((item) => item.value === activeValue);
  const clearActive = React.useCallback(() => setActiveValue(undefined), []);
  const baseId = React.useId();
  const optionId = (index: number) => `${baseId}-option-${index}`;

  React.useEffect(() => {
    if (active < 0) return;
    document.getElementById(`${baseId}-option-${active}`)?.scrollIntoView?.({ block: "nearest" });
  }, [active, baseId]);

  const move = (step: 1 | -1) => {
    let next = active < 0 && step < 0 ? 0 : active;
    for (let i = 0; i < items.length; i++) {
      next = (next + step + items.length) % items.length;
      const item = items[next];
      if (item && !item.disabled) {
        setActiveValue(item.value);
        return;
      }
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter") {
      const item = items[active];
      if (!item || item.disabled) return;
      event.preventDefault();
      onSelect(item);
    }
  };

  return {
    active,
    clearActive,
    optionId,
    onKeyDown,
    activeId: items[active] ? optionId(active) : undefined,
  };
}

/**
 * Closes an open list on Escape, and only the list. A surrounding Radix dialog
 * listens on `document` in the capture phase, so this has to run before that.
 */
export function useCloseOnEscape(open: boolean, close: () => void) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing) return;
      event.stopPropagation();
      close();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, close]);
}
