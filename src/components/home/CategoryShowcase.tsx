import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, MoveHorizontal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SHOWCASE_CATEGORIES, type ShowcaseCategory } from "../../data/categoriesData";

const PANEL_COUNT = SHOWCASE_CATEGORIES.length;
const ANGLE_STEP = 360 / PANEL_COUNT; // 60deg
const CYLINDER_RADIUS = 305;
const SLICES = 9;
const PANEL_ARC_DEG = 41;
const SLICE_STEP_DEG = PANEL_ARC_DEG / SLICES;
// Exact chord width on the cylinder so image mapping & 3D slice edges match 1:1
const SLICE_CHORD_WIDTH = 2 * CYLINDER_RADIUS * Math.tan((SLICE_STEP_DEG * Math.PI) / 360);
const PANEL_WIDTH = SLICE_CHORD_WIDTH * SLICES;
const PANEL_HEIGHT = 324;
const SLICE_BASE_WIDTH = SLICE_CHORD_WIDTH;
const SLICE_RENDER_WIDTH = SLICE_CHORD_WIDTH + 1.05;

const AUTO_ROTATE_MS = 4200;

function normalizeCategoryIndex(angle: number): number {
  const raw = Math.round(-angle / ANGLE_STEP);
  return ((raw % PANEL_COUNT) + PANEL_COUNT) % PANEL_COUNT;
}

function shortestAngleToCategory(currentAngle: number, targetIndex: number): number {
  const desiredMod = -targetIndex * ANGLE_STEP;
  const diff = ((((desiredMod - currentAngle) % 360) + 540) % 360) - 180;
  return currentAngle + diff;
}

interface CurvedPanelProps {
  category: ShowcaseCategory;
  panelIndex: number;
  isActive: boolean;
  isReflection?: boolean;
  prefersReduced: boolean;
  onSelect: (index: number) => void;
  setGroupRef: (el: HTMLDivElement | null) => void;
}

function CurvedPanel({
  category,
  panelIndex,
  isActive,
  isReflection = false,
  prefersReduced,
  onSelect,
  setGroupRef,
}: CurvedPanelProps) {
  const panelBaseAngle = panelIndex * ANGLE_STEP;
  const midSlice = (SLICES - 1) / 2;

  return (
    <div
      ref={setGroupRef}
      onClick={isReflection ? undefined : () => onSelect(panelIndex)}
      role={isReflection ? undefined : "button"}
      tabIndex={isReflection ? undefined : 0}
      aria-label={isReflection ? undefined : `Focus ${category.name}`}
      onKeyDown={
        isReflection
          ? undefined
          : (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(panelIndex);
              }
            }
      }
      className={
        isReflection
          ? "pointer-events-none absolute top-0 left-0 h-full w-full"
          : "group absolute top-0 left-0 h-full w-full cursor-pointer focus-visible:outline-none"
      }
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {Array.from({ length: SLICES }, (_, sliceIdx) => {
        const offsetSlice = sliceIdx - midSlice;
        const sliceAngle = panelBaseAngle + offsetSlice * SLICE_STEP_DEG;
        const isLeftEdge = sliceIdx === 0;
        const isRightEdge = sliceIdx === SLICES - 1;
        const edgeRadius = `${isLeftEdge ? "20px" : "0px"} ${isRightEdge ? "20px" : "0px"} ${
          isRightEdge ? "20px" : "0px"
        } ${isLeftEdge ? "20px" : "0px"}`;

        return (
          <div
            key={sliceIdx}
            className="absolute top-1/2 left-1/2"
            style={{
              width: `${SLICE_RENDER_WIDTH}px`,
              height: `${PANEL_HEIGHT}px`,
              marginLeft: `${-SLICE_RENDER_WIDTH / 2}px`,
              marginTop: `${-PANEL_HEIGHT / 2}px`,
              transformStyle: "preserve-3d",
              transform: `rotateY(${sliceAngle}deg) translateZ(${CYLINDER_RADIUS}px)`,
            }}
          >
            {/* Leaf clipped surface (safe for overflow, opacity, filter without flattening preserve-3d) */}
            <div
              className="relative h-full w-full overflow-hidden"
              style={{
                borderRadius: edgeRadius,
                background: category.panelBackdrop,
                filter: "brightness(var(--panel-brightness, 1))",
                borderTop: `1px solid rgba(${category.accentRgb}, var(--panel-border-alpha, 0.35))`,
                borderBottom: `1px solid rgba(${category.accentRgb}, var(--panel-border-alpha, 0.28))`,
                borderLeft: isLeftEdge
                  ? `1px solid rgba(${category.accentRgb}, var(--panel-border-alpha, 0.45))`
                  : "none",
                borderRight: isRightEdge
                  ? `1px solid rgba(${category.accentRgb}, var(--panel-border-alpha, 0.45))`
                  : "none",
                boxShadow: isActive && !isReflection
                  ? `0 22px 48px -18px rgba(${category.accentRgb}, 0.42)`
                  : "none",
                transition: "box-shadow 450ms ease",
              }}
            >
              {/* Full-width panel canvas shifted per slice so image & glare align seamlessly */}
              <div
                className="relative h-full shrink-0"
                style={{
                  width: `${PANEL_WIDTH}px`,
                  transform: `translateX(${-sliceIdx * SLICE_BASE_WIDTH}px)`,
                }}
              >
                {/* Studio backdrop tint */}
                <div
                  className="absolute inset-0"
                  style={{ background: category.panelBackdrop }}
                />

                {/* Product photograph */}
                <img
                  src={category.imageSrc}
                  alt={isReflection ? "" : category.imageAlt}
                  draggable={false}
                  loading="eager"
                  className={`relative z-[1] h-full w-full select-none ${
                    category.imageFit === "contain"
                      ? "object-contain p-5"
                      : "object-cover"
                  }`}
                  style={{
                    objectPosition: category.imagePosition ?? "50% 50%",
                  }}
                />

                {/* Subtle edge vignette & category rim gradient so bright photos sit naturally in dark space */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2]"
                  style={{
                    background: `linear-gradient(180deg, rgba(7,7,10,0.28) 0%, rgba(7,7,10,0.02) 24%, rgba(7,7,10,0.04) 72%, rgba(7,7,10,0.68) 100%), radial-gradient(circle at 50% 45%, transparent 48%, rgba(${category.accentRgb}, 0.16) 100%)`,
                  }}
                />

                {/* Moving reflective display glare */}
                {!prefersReduced && (
                  <div
                    aria-hidden="true"
                    className="showcase-glare-sweep pointer-events-none absolute -top-1/2 -left-1/3 z-[3] h-[200%] w-[58%]"
                    style={{
                      animationDelay: `${panelIndex * -1.05}s`,
                      background: `linear-gradient(90deg, transparent 0%, rgba(${category.accentRgb}, 0.10) 32%, rgba(255,255,255,0.22) 50%, rgba(${category.accentRgb}, 0.08) 68%, transparent 100%)`,
                      mixBlendMode: "screen",
                    }}
                  />
                )}

                {/* Depth veil controlled by CSS custom property */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[4]"
                  style={{
                    backgroundColor: "#07070A",
                    opacity: "var(--panel-veil, 0)",
                  }}
                />

                {/* Minimal top glass hairline + subtle category tag at bottom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)`,
                  }}
                />
                {!isReflection && (
                  <div className="pointer-events-none absolute right-3.5 bottom-3 left-3.5 z-[5] flex items-center justify-between">
                    <span className="font-mono text-[9.5px] tracking-[0.18em] text-white/75 uppercase">
                      {category.indexLabel}
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-opacity duration-300"
                      style={{
                        backgroundColor: category.accentSoft,
                        opacity: isActive ? 1 : 0.45,
                        boxShadow: isActive ? `0 0 10px ${category.accent}` : "none",
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CategoryShowcase() {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const dragSheenRef = useRef<HTMLDivElement | null>(null);

  // 3D DOM refs driven smoothly at 60fps without triggering React re-renders
  const mainTiltRef = useRef<HTMLDivElement | null>(null);
  const mainRotorRef = useRef<HTMLDivElement | null>(null);
  const reflTiltRef = useRef<HTMLDivElement | null>(null);
  const reflRotorRef = useRef<HTMLDivElement | null>(null);
  const panelGroupRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reflPanelGroupRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Physics state refs
  const currentAngleRef = useRef(0);
  const targetAngleRef = useRef(0);
  const activeIndexRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isHoveringCarouselRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const didDragMoveRef = useRef(false);
  const lastManualActionRef = useRef(0);

  // Smooth tilt refs (mouse + scroll)
  const targetMouseTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: -3.5, y: 0 });
  const scrollTiltXRef = useRef(0);

  const syncActiveIndex = useCallback((nextIdx: number) => {
    if (activeIndexRef.current !== nextIdx) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, []);

  const selectCategory = useCallback(
    (index: number) => {
      if (didDragMoveRef.current) return;
      lastManualActionRef.current = performance.now();
      targetAngleRef.current = shortestAngleToCategory(currentAngleRef.current, index);
      syncActiveIndex(index);
    },
    [syncActiveIndex],
  );

  // Auto-rotation interval (4.2s) pausing during drag/hover or immediately after manual interaction
  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      if (isDraggingRef.current || isHoveringCarouselRef.current) return;
      if (performance.now() - lastManualActionRef.current < 2600) return;

      const nextIdx = (activeIndexRef.current + 1) % PANEL_COUNT;
      targetAngleRef.current = shortestAngleToCategory(currentAngleRef.current, nextIdx);
      syncActiveIndex(nextIdx);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(interval);
  }, [prefersReduced, syncActiveIndex]);

  // Scroll listener for subtle 3D tilt (non-blocking)
  useEffect(() => {
    if (prefersReduced) return;
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const ratio = Math.min(1, Math.max(0, window.scrollY / vh));
      scrollTiltXRef.current = -ratio * 9;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReduced]);

  const applyTransforms = useCallback(
    (angle: number, tiltX: number, tiltY: number, elapsedSec: number) => {
      const tiltTransform = `rotateX(${tiltX.toFixed(3)}deg) rotateY(${tiltY.toFixed(3)}deg)`;
      const rotorTransform = `rotateY(${angle.toFixed(3)}deg)`;

      if (mainTiltRef.current) mainTiltRef.current.style.transform = tiltTransform;
      if (mainRotorRef.current) mainRotorRef.current.style.transform = rotorTransform;
      if (reflTiltRef.current) reflTiltRef.current.style.transform = tiltTransform;
      if (reflRotorRef.current) reflRotorRef.current.style.transform = rotorTransform;

      for (let i = 0; i < PANEL_COUNT; i++) {
        const panelEl = panelGroupRefs.current[i];
        const reflEl = reflPanelGroupRefs.current[i];

        const worldAngle = i * ANGLE_STEP + angle;
        const delta = ((((worldAngle % 360) + 540) % 360) - 180);
        const frontness = (Math.cos((delta * Math.PI) / 180) + 1) / 2;

        const brightness = 0.42 + 0.58 * Math.pow(frontness, 1.15);
        const veil = 0.68 * (1 - Math.pow(frontness, 0.9));
        const borderAlpha = 0.14 + 0.52 * Math.pow(frontness, 1.35);

        const floatY = prefersReduced
          ? 0
          : Math.sin(elapsedSec * (0.95 + i * 0.08) + i * 1.25) * 6.5;

        if (panelEl) {
          panelEl.style.transform = `translate3d(0, ${floatY.toFixed(2)}px, 0)`;
          panelEl.style.setProperty("--panel-brightness", brightness.toFixed(3));
          panelEl.style.setProperty("--panel-veil", veil.toFixed(3));
          panelEl.style.setProperty("--panel-border-alpha", borderAlpha.toFixed(3));
        }

        if (reflEl) {
          reflEl.style.transform = `translate3d(0, ${(floatY * 0.65).toFixed(2)}px, 0)`;
          reflEl.style.setProperty("--panel-brightness", (brightness * 0.8).toFixed(3));
          reflEl.style.setProperty("--panel-veil", Math.min(0.84, veil + 0.16).toFixed(3));
          reflEl.style.setProperty("--panel-border-alpha", (borderAlpha * 0.45).toFixed(3));
        }
      }

      if (dragSheenRef.current) {
        const progressNorm = (((angle / 360) % 1) + 1) % 1;
        dragSheenRef.current.style.left = `${(progressNorm * 78).toFixed(2)}%`;
      }
    },
    [prefersReduced],
  );

  // Single settle pass when reduced motion is enabled
  useEffect(() => {
    if (!prefersReduced) return;
    currentAngleRef.current = targetAngleRef.current;
    applyTransforms(currentAngleRef.current, -3.5, 0, 0);
  }, [prefersReduced, activeIndex, applyTransforms]);

  // Continuous 60fps animation loop (independent of activeIndex so float phase never resets)
  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsedSec = now / 1000;

      if (!isDraggingRef.current) {
        const angleEase = 1 - Math.exp(-8.5 * dt);
        currentAngleRef.current += (targetAngleRef.current - currentAngleRef.current) * angleEase;
      }

      const angle = currentAngleRef.current;
      if (isDraggingRef.current) {
        syncActiveIndex(normalizeCategoryIndex(angle));
      }

      const desiredTiltX = -3.5 + targetMouseTiltRef.current.x + scrollTiltXRef.current;
      const desiredTiltY = targetMouseTiltRef.current.y;
      const tiltEase = 1 - Math.exp(-6.5 * dt);
      currentTiltRef.current.x += (desiredTiltX - currentTiltRef.current.x) * tiltEase;
      currentTiltRef.current.y += (desiredTiltY - currentTiltRef.current.y) * tiltEase;

      applyTransforms(angle, currentTiltRef.current.x, currentTiltRef.current.y, elapsedSec);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced, applyTransforms, syncActiveIndex]);

  // Mouse responsiveness across the showcase section
  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetMouseTiltRef.current = {
      x: -ny * 7.5,
      y: nx * 11,
    };
  };

  const handleSectionMouseLeave = () => {
    targetMouseTiltRef.current = { x: 0, y: 0 };
  };

  // Thin purple line pointer drag handlers
  const handleDragPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic or unsupported pointer events may not have an active pointerId
    }
    isDraggingRef.current = true;
    setIsDragging(true);
    didDragMoveRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartAngleRef.current = currentAngleRef.current;
    lastManualActionRef.current = performance.now();
  };

  const handleDragPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 3) {
      didDragMoveRef.current = true;
    }
    const nextAngle = dragStartAngleRef.current + dx * 0.44;
    currentAngleRef.current = nextAngle;
    targetAngleRef.current = nextAngle;
    if (prefersReduced) {
      syncActiveIndex(normalizeCategoryIndex(nextAngle));
      applyTransforms(nextAngle, -3.5, 0, 0);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer capture was already released
    }
    isDraggingRef.current = false;
    setIsDragging(false);
    lastManualActionRef.current = performance.now();

    const snappedAngle = Math.round(currentAngleRef.current / ANGLE_STEP) * ANGLE_STEP;
    targetAngleRef.current = snappedAngle;
    syncActiveIndex(normalizeCategoryIndex(snappedAngle));
    window.setTimeout(() => {
      didDragMoveRef.current = false;
    }, 40);
  };

  const handleScrollToExplore = () => {
    const nextEl = document.getElementById("explore-catalog");
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const activeCategory = SHOWCASE_CATEGORIES[activeIndex];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      aria-label="Featured hardware categories"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#07070A] pt-20 pb-8 text-white"
    >
      {/* Dynamic category ambient studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(circle at 67% 44%, rgba(${activeCategory.accentRgb}, 0.16) 0%, rgba(${activeCategory.accentRgb}, 0.05) 34%, rgba(7, 7, 10, 0) 68%)`,
        }}
      />

      {/* Main two-column hero composition */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-center px-6 sm:px-10 lg:px-14">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* LEFT SIDE: Category Heading, Description, Primary CTA, Browse All */}
          <div className="relative z-20 lg:col-span-5 lg:pr-6">
            <div className="min-h-[260px] flex flex-col justify-center">
              <motion.div
                key={activeCategory.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-px w-6 transition-colors duration-300"
                    style={{ backgroundColor: activeCategory.accent }}
                  />
                  <span
                    className="font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-300"
                    style={{ color: activeCategory.accentSoft }}
                  >
                    {activeCategory.indicatorLabel}
                  </span>
                </div>

                <h1 className="text-4xl font-semibold tracking-[-0.03em] leading-[1.06] text-white sm:text-5xl xl:text-[3.55rem]">
                  {activeCategory.headingBefore}
                  <span
                    className="font-serif font-normal italic transition-colors duration-300"
                    style={{ color: activeCategory.accentSoft }}
                  >
                    {activeCategory.headingItalic}
                  </span>
                  {activeCategory.headingAfter ?? ""}
                </h1>

                <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400 sm:text-[1.05rem]">
                  {activeCategory.description}
                </p>
              </motion.div>

              {/* Primary Shopping Button + Browse All Six Categories */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to={activeCategory.shopHref}
                  className="group inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-white/[0.06] py-2 pr-2 pl-5 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-white/[0.11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <span>{activeCategory.buttonText}</span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{
                      backgroundColor: activeCategory.accent,
                      boxShadow: `0 0 18px rgba(${activeCategory.accentRgb}, 0.55)`,
                    }}
                  >
                    <ArrowRight size={15} strokeWidth={1.6} className="text-white" aria-hidden="true" />
                  </span>
                </Link>

                <Link
                  to="/explore"
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  Browse all six categories
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Large Floating 3D Cylindrical Carousel, Reflection, Purple Drag Line, Indicators */}
          <div className="relative z-10 flex flex-col items-center lg:col-span-7">
            <div
              onMouseEnter={() => {
                isHoveringCarouselRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveringCarouselRef.current = false;
              }}
              className="relative flex w-full flex-col items-center"
            >
              {/* Responsive 3D stage wrapper (full 1:1 composition on desktop, scaled proportionally on narrow mobile) */}
              <div className="relative h-[265px] w-full sm:h-[365px] md:h-[430px] lg:h-[478px]">
                <div className="origin-top scale-[0.55] sm:scale-[0.76] md:scale-[0.9] lg:scale-100">
                  {/* Main 3D Cylindrical Stage */}
                  <div
                    className="relative h-[348px] w-full select-none"
                    style={{
                      perspective: "1350px",
                      perspectiveOrigin: "50% 52%",
                    }}
                  >
                    {/* Radial halo centered behind active screen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[90px] transition-all duration-700"
                      style={{
                        background: `radial-gradient(circle, rgba(${activeCategory.accentRgb}, 0.42) 0%, rgba(7,7,10,0) 72%)`,
                      }}
                    />

                    <div
                      ref={mainTiltRef}
                      className="relative h-full w-full"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <div
                        ref={mainRotorRef}
                        className="relative h-full w-full"
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        {SHOWCASE_CATEGORIES.map((category, idx) => (
                          <CurvedPanel
                            key={category.id}
                            category={category}
                            panelIndex={idx}
                            isActive={idx === activeIndex}
                            prefersReduced={prefersReduced}
                            onSelect={selectCategory}
                            setGroupRef={(el) => {
                              panelGroupRefs.current[idx] = el;
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Synchronized Floor Reflection Beneath Carousel */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative mt-1 h-[126px] w-full overflow-hidden select-none"
                  >
                    {/* Subtle floor light pool */}
                    <div
                      className="absolute top-0 left-1/2 h-16 w-[520px] -translate-x-1/2 rounded-full opacity-35 blur-[36px] transition-all duration-700"
                      style={{
                        background: `radial-gradient(ellipse, rgba(${activeCategory.accentRgb}, 0.36) 0%, rgba(7,7,10,0) 72%)`,
                      }}
                    />

                    <div
                      className="relative h-[348px] w-full origin-top"
                      style={{
                        transform: "scaleY(0.56)",
                        maskImage:
                          "linear-gradient(to bottom, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.16) 44%, transparent 94%)",
                        WebkitMaskImage:
                          "linear-gradient(to bottom, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.16) 44%, transparent 94%)",
                        filter: "blur(0.7px)",
                      }}
                    >
                      <div
                        className="relative h-full w-full"
                        style={{ transform: "scaleY(-1)" }}
                      >
                        <div
                          className="relative h-full w-full"
                          style={{
                            perspective: "1350px",
                            perspectiveOrigin: "50% 52%",
                          }}
                        >
                          <div
                            ref={reflTiltRef}
                            className="relative h-full w-full"
                            style={{ transformStyle: "preserve-3d" }}
                          >
                            <div
                              ref={reflRotorRef}
                              className="relative h-full w-full"
                              style={{ transformStyle: "preserve-3d" }}
                            >
                              {SHOWCASE_CATEGORIES.map((category, idx) => (
                                <CurvedPanel
                                  key={`${category.id}-refl`}
                                  category={category}
                                  panelIndex={idx}
                                  isActive={idx === activeIndex}
                                  isReflection
                                  prefersReduced={prefersReduced}
                                  onSelect={selectCategory}
                                  setGroupRef={(el) => {
                                    reflPanelGroupRefs.current[idx] = el;
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thin Purple Manual Rotation Control Line + DRAG THE LINE */}
              <div className="mt-2 flex w-full max-w-[460px] flex-col items-center">
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Drag horizontally to rotate product categories"
                  aria-valuemin={1}
                  aria-valuemax={PANEL_COUNT}
                  aria-valuenow={activeIndex + 1}
                  aria-valuetext={activeCategory.name}
                  onPointerDown={handleDragPointerDown}
                  onPointerMove={handleDragPointerMove}
                  onPointerUp={finishDrag}
                  onPointerCancel={finishDrag}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight") {
                      e.preventDefault();
                      selectCategory((activeIndex + 1) % PANEL_COUNT);
                    } else if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      selectCategory((activeIndex - 1 + PANEL_COUNT) % PANEL_COUNT);
                    }
                  }}
                  className={`group relative flex h-8 w-full touch-none items-center select-none focus-visible:outline-none ${
                    isDragging ? "cursor-grabbing" : "cursor-grab"
                  }`}
                >
                  {/* Thin purple line */}
                  <div className="relative h-[1.5px] w-full overflow-hidden rounded-full bg-[#8B5CF6]/40 transition-colors duration-200 group-hover:bg-[#8B5CF6]/65">
                    <div
                      ref={dragSheenRef}
                      className="absolute top-0 h-full w-[22%] rounded-full bg-[#A855F7] shadow-[0_0_12px_rgba(168,85,247,0.85)]"
                      style={{ left: "0%" }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-zinc-500/75 select-none">
                  <MoveHorizontal size={12} strokeWidth={1.6} aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                    DRAG THE LINE
                  </span>
                </div>
              </div>

              {/* Six Clickable Monospace Category Indicators */}
              <div
                role="tablist"
                aria-label="Product categories"
                className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:gap-x-6"
              >
                {SHOWCASE_CATEGORIES.map((cat, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => selectCategory(idx)}
                      className={`relative pb-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 ${
                        isSelected ? "opacity-100" : "text-white/25 hover:text-white/60"
                      }`}
                      style={isSelected ? { color: cat.accentSoft } : undefined}
                    >
                      {cat.indicatorLabel}
                      {isSelected && (
                        <motion.span
                          layoutId="category-indicator-line"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute right-0 bottom-0 left-0 h-[1.5px] rounded-full"
                          style={{
                            backgroundColor: cat.accent,
                            boxShadow: `0 0 10px rgba(${cat.accentRgb}, 0.75)`,
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Instruction: SCROLL TO EXPLORE */}
      <div className="relative z-20 mx-auto mt-6 flex w-full max-w-[1440px] justify-center px-6">
        <button
          type="button"
          onClick={handleScrollToExplore}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-zinc-500/80 uppercase transition-colors hover:text-zinc-300 focus-visible:outline-none"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown
            size={11}
            strokeWidth={1.6}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </button>
      </div>
    </section>
  );
}
