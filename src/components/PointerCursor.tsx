import { useEffect, useRef } from "react";
import "./PointerCursor.css";

export function PointerCursor() {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    const mouseAvailable = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastFrame = 0;
    let active = false;
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;

    function place(element: HTMLSpanElement, x: number, y: number) {
      element.style.translate = `${x}px ${y}px`;
    }

    function stopFollowing() {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }

    const follow = (now: number) => {
      frame = 0;
      const elapsed = Math.max(0, Math.min(now - lastFrame, 50));
      lastFrame = now;
      const ease = 1 - Math.exp(-elapsed / 72);
      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;

      if (reducedMotion.matches || Math.hypot(targetX - ringX, targetY - ringY) < 0.3) {
        ringX = targetX;
        ringY = targetY;
      } else {
        frame = window.requestAnimationFrame(follow);
      }

      place(ring, ringX, ringY);
    };

    function hide() {
      stopFollowing();
      active = false;
      root.removeAttribute("data-nexora-cursor");
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !mouseAvailable.matches) return;

      targetX = event.clientX;
      targetY = event.clientY;
      place(dot, targetX, targetY);

      if (!active || reducedMotion.matches) {
        stopFollowing();
        ringX = targetX;
        ringY = targetY;
        place(ring, ringX, ringY);
        active = true;
        root.setAttribute("data-nexora-cursor", "");
      } else if (!frame) {
        lastFrame = performance.now();
        frame = window.requestAnimationFrame(follow);
      }
    };

    function handleExit(event: PointerEvent) {
      if (event.relatedTarget === null) hide();
    }

    function handleDown(event: PointerEvent) {
      if (event.pointerType !== "mouse") hide();
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerout", handleExit, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("blur", hide);
    mouseAvailable.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerout", handleExit);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("blur", hide);
      mouseAvailable.removeEventListener("change", hide);
      hide();
    };
  }, []);

  return (
    <div className="nexora-cursor" aria-hidden="true">
      <span ref={ringRef} className="nexora-cursor-ring" />
      <span ref={dotRef} className="nexora-cursor-dot" />
    </div>
  );
}
