"use client";

import { useEffect } from "react";

/** Marks the page while the pointer is over its scrollbar. Browsers cannot
 * animate scrollbar:hover itself, so globals.css fades the colours from here. */
export default function ScrollbarHover() {
  useEffect(() => {
    const root = document.documentElement;
    const set = (over: boolean) => { if (root.hasAttribute("data-scrollbar-hover") !== over) root.toggleAttribute("data-scrollbar-hover", over); };
    const move = (event: PointerEvent) => set(event.target === root && (event.clientX >= root.clientWidth || event.clientY >= root.clientHeight));
    const leave = () => set(false);
    document.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => { document.removeEventListener("pointermove", move); root.removeEventListener("pointerleave", leave); leave(); };
  }, []);
  return null;
}
