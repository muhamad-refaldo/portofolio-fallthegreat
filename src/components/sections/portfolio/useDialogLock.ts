"use client";

import { useEffect, useRef } from "react";

let locks = 0;

/** Locks body scroll without layout shift and restores focus on close. */
export function useDialogLock(panelRef: React.RefObject<HTMLElement | null>, closeOnBackdrop: () => void) {
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    locks += 1;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      locks = Math.max(0, locks - 1);
      if (locks === 0) {
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
      }
      restoreRef.current?.focus({ preventScroll: true });
    };
  }, [panelRef]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOnBackdrop();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeOnBackdrop]);
}
