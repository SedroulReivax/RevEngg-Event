import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { SHOWCASE_CATEGORIES } from "../../data/categoriesData";

const CarouselStage3D = lazy(() => import("./CarouselStage3D"));

const PANEL_COUNT = SHOWCASE_CATEGORIES.length;
const ANGLE_STEP_RAD = (Math.PI * 2) / PANEL_COUNT;
const AUTO_ROTATE_MS = 4200;

function wrapAngle(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

function normalizeCategoryIndex(angleRad: number): number {
  const raw = Math.round(-angleRad / ANGLE_STEP_RAD);
  return ((raw % PANEL_COUNT) + PANEL_COUNT) % PANEL_COUNT;
}

function shortestAngleToCategory(currentRad: number, targetIndex: number): number {
  const desired = -targetIndex * ANGLE_STEP_RAD;
  return currentRad + wrapAngle(desired - currentRad);
}

export function CategoryShowcase() {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDraggingRing, setIsDraggingRing] = useState(false);
  const [stageReady, setStageReady] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const ringRotorSvgRef = useRef<SVGGElement | null>(null);
  const ringFaceRef = useRef<SVGSVGElement | null>(null);
  const ringPointerRef = useRef<{ id: number; angle: number; distance: number } | null>(null);

  // Frame-rate-independent physics refs (radians) — zero per-frame React state updates
  const currentAngleRadRef = useRef(0);
  const targetAngleRadRef = useRef(0);
  const velocityRadRef = useRef(0);
  const activeIndexRef = useRef(0);

  const isDraggingRef = useRef(false);
  const isHoveringCarouselRef = useRef(false);
  const dragLastXRef = useRef(0);
  const lastDragMoveMsRef = useRef(0);
  const cycleElapsedMsRef = useRef(0);
  const manualPauseUntilRef = useRef(0);

  // Section-wide subtle 3D mouse + scroll tilt
  const targetMouseTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 3.5, y: 0 });
  const scrollTiltXRef = useRef(0);

  const syncActiveIndex = useCallback((nextIdx: number, resetProgress = false) => {
    if (activeIndexRef.current !== nextIdx) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
      if (resetProgress) {
        cycleElapsedMsRef.current = 0;
      }
    }
  }, []);

  const selectCategory = useCallback(
    (index: number) => {
      velocityRadRef.current = 0;
      manualPauseUntilRef.current = performance.now() + 2600;
      cycleElapsedMsRef.current = 0;
      targetAngleRadRef.current = shortestAngleToCategory(currentAngleRadRef.current, index);
      syncActiveIndex(index, true);
    },
    [syncActiveIndex],
  );

  // Scroll tilt contribution
  useEffect(() => {
    if (prefersReduced) return;
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const ratio = Math.min(1, Math.max(0, window.scrollY / vh));
      scrollTiltXRef.current = ratio * 8;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [prefersReduced]);

  // Unified frame-rate-independent physics, YouTube progress bar & auto-advance loop
  useEffect(() => {
    let rafId = 0;
    let lastNow = performance.now();
    const tick = (now: number) => {
      const elapsedMs = Math.min(50, Math.max(0, now - lastNow));
      const dt = elapsedMs / 1000;
      lastNow = now;

      if (prefersReduced) {
        currentAngleRadRef.current = targetAngleRadRef.current;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(1)";
        }
      } else {
        // Momentum decay after release, then snap cleanly to nearest category
        if (!isDraggingRef.current) {
          if (Math.abs(velocityRadRef.current) > 0.04) {
            const decay = Math.exp(-5.4 * dt);
            currentAngleRadRef.current += velocityRadRef.current * (1 - decay) / 5.4;
            targetAngleRadRef.current = currentAngleRadRef.current;
            velocityRadRef.current *= decay;
            syncActiveIndex(normalizeCategoryIndex(currentAngleRadRef.current), false);
            cycleElapsedMsRef.current = 0;
          } else if (velocityRadRef.current !== 0) {
            velocityRadRef.current = 0;
            const snappedIdx = normalizeCategoryIndex(currentAngleRadRef.current);
            targetAngleRadRef.current = shortestAngleToCategory(
              currentAngleRadRef.current,
              snappedIdx,
            );
            syncActiveIndex(snappedIdx, true);
          } else {
            const ease = 1 - Math.exp(-8.5 * dt);
            currentAngleRadRef.current +=
              (targetAngleRadRef.current - currentAngleRadRef.current) * ease;
          }
        }

        // YouTube-style left-to-right progress bar driving auto-rotation
        const isPaused =
          isDraggingRef.current ||
          isHoveringCarouselRef.current ||
          now < manualPauseUntilRef.current;

        if (!isPaused) cycleElapsedMsRef.current += elapsedMs;
        const progressNorm = Math.min(1, cycleElapsedMsRef.current / AUTO_ROTATE_MS);

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progressNorm.toFixed(4)})`;
        }

        if (!isPaused && cycleElapsedMsRef.current >= AUTO_ROTATE_MS) {
          cycleElapsedMsRef.current = 0;
          const nextIdx = (activeIndexRef.current + 1) % PANEL_COUNT;
          targetAngleRadRef.current = shortestAngleToCategory(currentAngleRadRef.current, nextIdx);
          syncActiveIndex(nextIdx, true);
        }

        // Smooth tilt easing
        const desiredTiltX = 3.5 + targetMouseTiltRef.current.x + scrollTiltXRef.current;
        const desiredTiltY = targetMouseTiltRef.current.y;
        const tiltEase = 1 - Math.exp(-6.5 * dt);
        currentTiltRef.current.x += (desiredTiltX - currentTiltRef.current.x) * tiltEase;
        currentTiltRef.current.y += (desiredTiltY - currentTiltRef.current.y) * tiltEase;
      }

      // Sync visual orbital ring marker directly in DOM
      if (ringRotorSvgRef.current) {
        const deg = ((currentAngleRadRef.current * 180) / Math.PI).toFixed(2);
        ringRotorSvgRef.current.setAttribute("transform", `rotate(${deg} 140 140)`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced, syncActiveIndex]);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetMouseTiltRef.current = {
      x: ny * 5.5,
      y: nx * 8.5,
    };
  };

  const handleSectionMouseLeave = () => {
    targetMouseTiltRef.current = { x: 0, y: 0 };
  };

  const startDrag = useCallback((clientX: number) => {
    isDraggingRef.current = true;
    setIsDraggingRing(true);
    dragLastXRef.current = clientX;
    lastDragMoveMsRef.current = performance.now();
    velocityRadRef.current = 0;
    cycleElapsedMsRef.current = 0;
    manualPauseUntilRef.current = performance.now() + 2600;
  }, []);

  const rotateDrag = useCallback(
    (radDelta: number) => {
      if (!isDraggingRef.current) return;
      const now = performance.now();
      const elapsed = Math.max(8, now - lastDragMoveMsRef.current) / 1000;
      lastDragMoveMsRef.current = now;
      currentAngleRadRef.current += radDelta;
      targetAngleRadRef.current = currentAngleRadRef.current;
      velocityRadRef.current = Math.max(-7.5, Math.min(7.5, radDelta / elapsed));
      cycleElapsedMsRef.current = 0;
      syncActiveIndex(normalizeCategoryIndex(currentAngleRadRef.current), false);
    },
    [syncActiveIndex],
  );

  const moveDrag = useCallback((clientX: number) => {
    const dx = clientX - dragLastXRef.current;
    dragLastXRef.current = clientX;
    if (dx !== 0) rotateDrag(dx * 0.0085);
  }, [rotateDrag]);

  const endDrag = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDraggingRing(false);
    manualPauseUntilRef.current = performance.now() + 2400;

    if (prefersReduced || performance.now() - lastDragMoveMsRef.current > 100 ||
        Math.abs(velocityRadRef.current) <= 0.12) {
      velocityRadRef.current = 0;
      const snappedIdx = normalizeCategoryIndex(currentAngleRadRef.current);
      targetAngleRadRef.current = shortestAngleToCategory(currentAngleRadRef.current, snappedIdx);
      syncActiveIndex(snappedIdx, true);
    }

  }, [prefersReduced, syncActiveIndex]);

  const getRingPointerAngle = (clientX: number, clientY: number) => {
    const face = ringFaceRef.current!.getBoundingClientRect();
    return Math.atan2(
      (clientY - face.top - face.height / 2) / face.height,
      (clientX - face.left - face.width / 2) / face.width,
    );
  };

  // Circular Drag Ring pointer handlers
  const handleRingPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0 || isDraggingRef.current) return;
    ringPointerRef.current = {
      id: e.pointerId,
      angle: getRingPointerAngle(e.clientX, e.clientY),
      distance: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    startDrag(e.clientX);
  };

  const handleRingPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const pointer = ringPointerRef.current;
    if (pointer?.id !== e.pointerId) return;
    const angle = getRingPointerAngle(e.clientX, e.clientY);
    const delta = wrapAngle(angle - pointer.angle);
    pointer.angle = angle;
    pointer.distance += Math.abs(delta);
    if (delta !== 0) rotateDrag(delta);
  };

  const handleRingPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const pointer = ringPointerRef.current;
    if (pointer?.id !== e.pointerId) return;
    ringPointerRef.current = null;
    endDrag();
    if (e.type === "pointerup" && pointer.distance < 0.08) {
      const angleFromFront = pointer.angle - Math.PI / 2 - currentAngleRadRef.current;
      selectCategory(normalizeCategoryIndex(-angleFromFront));
    }
  };

  const handleScrollToExplore = () => {
    document
      .getElementById("explore-catalog")
      ?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  const activeCategory = SHOWCASE_CATEGORIES[activeIndex];
  const fullHeadingText = `${activeCategory.headingBefore}${activeCategory.headingItalic}${activeCategory.headingAfter ?? ""}`;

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

      {/* Main Two-Column Hero Composition */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-center px-6 sm:px-10 lg:px-14">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT SIDE: Category Eyebrow, Exact Heading, Description, Primary CTA */}
          <div className="relative z-20 lg:col-span-5 lg:pr-6">
            <div className="flex min-h-[250px] flex-col justify-center">
              <motion.div
                key={activeCategory.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-px w-6 transition-colors duration-300"
                    style={{ backgroundColor: activeCategory.accent }}
                  />
                  <span
                    className="font-mono text-[11px] tracking-[0.11em] uppercase transition-colors duration-300"
                    style={{ color: activeCategory.accentSoft }}
                  >
                    {activeCategory.indicatorLabel}
                  </span>
                </div>

                <h1
                  aria-label={fullHeadingText}
                  className="text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.45rem]"
                >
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

          {/* RIGHT SIDE: Three.js Smooth 3D Carousel + Orbital Circular Drag Ring */}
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
              <div className="relative h-[320px] w-full sm:h-[400px] lg:h-[445px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 h-[280px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[90px] transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle, rgba(${activeCategory.accentRgb}, 0.42) 0%, rgba(7,7,10,0) 72%)`,
                  }}
                />

                {!stageReady && (
                  <img
                    src={activeCategory.imageSrc}
                    alt={activeCategory.imageAlt}
                    className="absolute inset-0 m-auto h-full w-full rounded-2xl object-contain p-6"
                  />
                )}
                <Suspense fallback={null}>
                  <CarouselStage3D
                    categories={SHOWCASE_CATEGORIES}
                    currentAngleRadRef={currentAngleRadRef}
                    currentTiltRef={currentTiltRef}
                    activeIndex={activeIndex}
                    prefersReduced={prefersReduced}
                    onReady={setStageReady}
                    onPanelClick={selectCategory}
                    onPointerDragStart={startDrag}
                    onPointerDragMove={moveDrag}
                    onPointerDragEnd={endDrag}
                  />
                </Suspense>
              </div>

              {/* Interactive Circular Drag Ring Directly Beneath the 6 Carousel Panels */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Drag the circular ring to rotate product categories"
                aria-valuemin={1}
                aria-valuemax={PANEL_COUNT}
                aria-valuenow={activeIndex + 1}
                aria-valuetext={activeCategory.name}
                onPointerDown={handleRingPointerDown}
                onPointerMove={handleRingPointerMove}
                onPointerUp={handleRingPointerUp}
                onPointerCancel={handleRingPointerUp}
                onLostPointerCapture={handleRingPointerUp}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    selectCategory((activeIndex + 1) % PANEL_COUNT);
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    selectCategory((activeIndex - 1 + PANEL_COUNT) % PANEL_COUNT);
                  }
                }}
                className={`relative -mt-4 flex h-[74px] w-[260px] items-center justify-center touch-none select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 sm:w-[320px] ${
                  isDraggingRing ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <svg
                  ref={ringFaceRef}
                  viewBox="0 0 280 280"
                  className="h-[220px] w-[220px] overflow-visible transition-transform duration-150 sm:h-[260px] sm:w-[260px]"
                  style={{ transform: "rotateX(74deg)" }}
                  aria-hidden="true"
                >
                  {/* Visible orbital ring track */}
                  <circle
                    cx="140"
                    cy="140"
                    r="112"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="2.5"
                  />
                  {/* Active category accent arc & rotating orbital node */}
                  <g ref={ringRotorSvgRef} transform="rotate(0 140 140)">
                    {SHOWCASE_CATEGORIES.map((cat, idx) => {
                      const a = (idx * 60 + 90) * (Math.PI / 180);
                      const cx = 140 + Math.cos(a) * 112;
                      const cy = 140 + Math.sin(a) * 112;
                      const isDotActive = idx === activeIndex;
                      return (
                        <circle
                          key={cat.id}
                          cx={cx}
                          cy={cy}
                          r={isDotActive ? 6.5 : 3.5}
                          fill={isDotActive ? activeCategory.accentSoft : "rgba(255,255,255,0.45)"}
                        />
                      );
                    })}
                    <path
                      d="M 84 237 A 112 112 0 0 0 196 237"
                      fill="none"
                      stroke={activeCategory.accentSoft}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </g>
                </svg>
                <span className="pointer-events-none absolute -bottom-2 font-mono text-[9.5px] tracking-[0.12em] text-zinc-500 uppercase">
                  Drag ring
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom Panel: YouTube-Style Progress Line ABOVE Full-Width Category Labels + Baseline Scroll Cue */}
      <div className="relative z-20 mx-auto mt-6 w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Non-draggable YouTube-style left-to-right progress track */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full overflow-hidden rounded-full bg-white/12"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left rounded-full transition-colors duration-300"
            style={{
              transform: "scaleX(0)",
              backgroundColor: activeCategory.accentSoft,
              boxShadow: `0 0 8px rgba(${activeCategory.accentRgb}, 0.65)`,
            }}
          />
        </div>

        {/* Full-width extreme-left aligned Title Case Category Tabs + Bottom-Right Aligned Scroll Cue */}
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-baseline lg:justify-between">
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-2.5 lg:pr-10"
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
                  className={`inline-flex items-baseline gap-2 text-left font-sans text-[13px] font-medium tracking-[-0.01em] transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 ${
                    isSelected ? "opacity-100" : "text-white/40 hover:text-white/75"
                  }`}
                  style={isSelected ? { color: activeCategory.accentSoft } : undefined}
                >
                  <span className="font-mono text-[11px] opacity-75">{cat.indexLabel}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleScrollToExplore}
            className="group inline-flex shrink-0 items-center gap-2 self-end font-mono text-[10px] tracking-[0.12em] text-zinc-500/85 uppercase transition-colors hover:text-zinc-300 focus-visible:outline-none lg:self-auto"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              size={11}
              strokeWidth={1.6}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
