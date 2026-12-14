"use client";

import { useEffect, useRef } from "react";

export function CursorEffects() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.dataset.cursor = "active";

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let dotX = pointerX;
    let dotY = pointerY;
    let ringX = pointerX;
    let ringY = pointerY;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let overInteractive = false;
    let raf = 0;

    const render = () => {
      dotX += (pointerX - dotX) * 0.42;
      dotY += (pointerY - dotY) * 0.42;
      ringX += (pointerX - ringX) * 0.16;
      ringY += (pointerY - ringY) * 0.16;
      scale += (targetScale - scale) * 0.16;

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      raf = requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      const target = event.target;
      const textInput =
        target instanceof Element &&
        Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
      visible = !textInput;

      if (target instanceof Element) {
        overInteractive = Boolean(
          target.closest("a, button, summary, [role='button'], [data-cursor]")
        );
      }

      targetScale = overInteractive ? 1.45 : 1;
      dot.style.opacity = visible ? "1" : "0";
      ring.style.opacity = visible ? "1" : "0";
    };

    const onPointerDown = () => {
      targetScale = overInteractive ? 1.3 : 0.82;
    };

    const onPointerUp = () => {
      targetScale = overInteractive ? 1.45 : 1;
    };

    const onPointerLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const onBlur = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onBlur);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      delete document.documentElement.dataset.cursor;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="soft-cursor pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 rounded-full bg-terracotta opacity-0 shadow-[0_0_0_1px_rgba(250,247,242,0.7)] will-change-transform"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="soft-cursor pointer-events-none fixed left-0 top-0 z-[89] h-7 w-7 rounded-full border border-pine/45 bg-transparent opacity-0 shadow-[0_0_0_1px_rgba(250,247,242,0.6),0_10px_28px_-14px_rgba(15,51,46,0.4)] will-change-transform"
      />
    </>
  );
}
