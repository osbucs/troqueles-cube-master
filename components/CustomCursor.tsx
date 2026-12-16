"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      raf = requestAnimationFrame(animateRing);
    };

    const CARD_SELECTOR = ".material-card, .bento-cell, .pillar-card";
    const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, select, label, .cursor-pointer";

    const setCrosshair = () => {
      document.body.classList.remove("cursor-hover");
      document.body.classList.add("cursor-crosshair");
    };
    const clearCrosshair = () => {
      document.body.classList.remove("cursor-crosshair");
    };
    const setHover = () => {
      document.body.classList.remove("cursor-crosshair");
      document.body.classList.add("cursor-hover");
    };
    const clearHover = () => {
      document.body.classList.remove("cursor-hover");
    };

    const attachListeners = () => {
      // Card elements → crosshair
      document.querySelectorAll<Element>(CARD_SELECTOR).forEach((el) => {
        el.addEventListener("mouseenter", setCrosshair);
        el.addEventListener("mouseleave", clearCrosshair);
      });
      // Interactive elements → hover ring
      document.querySelectorAll<Element>(INTERACTIVE_SELECTOR).forEach((el) => {
        el.addEventListener("mouseenter", setHover);
        el.addEventListener("mouseleave", clearHover);
      });
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(animateRing);
    attachListeners();

    const observer = new MutationObserver(() => attachListeners());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div id="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
