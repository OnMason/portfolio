"use client";

import { useEffect } from "react";

// Feeds pointer coordinates to CSS: --mx/--my on the root for the page glow,
// --sx/--sy (and --rx/--ry for [data-tilt]) on the hovered [data-spotlight].
export default function PointerEffects() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const root = document.documentElement;
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let last: PointerEvent | null = null;
    let card: HTMLElement | null = null;

    const settle = (el: HTMLElement) => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };

    const update = () => {
      frame = 0;
      if (!last) return;
      const { clientX, clientY, target } = last;
      root.style.setProperty("--mx", `${clientX}px`);
      root.style.setProperty("--my", `${clientY}px`);
      root.dataset.pointer = "";

      const hovered =
        target instanceof Element
          ? target.closest<HTMLElement>("[data-spotlight]")
          : null;
      if (card && card !== hovered) settle(card);
      card = hovered;
      if (!hovered) return;

      const rect = hovered.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      hovered.style.setProperty("--sx", `${x}px`);
      hovered.style.setProperty("--sy", `${y}px`);
      if (hovered.hasAttribute("data-tilt") && motionOk.matches) {
        hovered.style.setProperty("--ry", `${(x / rect.width - 0.5) * 6}deg`);
        hovered.style.setProperty("--rx", `${(0.5 - y / rect.height) * 6}deg`);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onLeave = () => {
      delete root.dataset.pointer;
      if (card) settle(card);
      card = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div aria-hidden="true" className="cursor-glow" />;
}
