import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { HERO_SLIDES } from "../../data/nexoraData";
import { HardwareVisual } from "../HardwareVisual";

export function HeroTiltCarousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  // Cursor tilt motion values
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothCursorX = useSpring(cursorX, { stiffness: 140, damping: 20 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 140, damping: 20 });

  // Scroll-driven tilt & depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollTiltX = useTransform(scrollYProgress, [0, 1], [0, -10]);
  const scrollShiftY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    cursorX.set(nx * 14);
    cursorY.set(-ny * 10);
  };

  const handleMouseLeave = () => {
    cursorX.set(0);
    cursorY.set(0);
  };

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#07070A] pt-28 pb-20 text-white sm:pt-32 sm:pb-24"
    >
      {/* Subtle violet studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-35 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.55) 0%, rgba(15,14,21,0) 72%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-code-dark">NEXORA HARDWARE ARCHIVE · 06 SYSTEMS</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Precision compute,{" "}
              <span className="serif-accent-light font-normal">calibrated</span> for every desk.
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous featured hardware"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C4B5FD]/35 bg-white/5 text-white transition-colors hover:border-[#C4B5FD] hover:bg-[#5B21B6]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next featured hardware"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C4B5FD]/35 bg-white/5 text-white transition-colors hover:border-[#C4B5FD] hover:bg-[#5B21B6]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 6-Image Dynamic 3D Tilt Carousel */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  transformPerspective: 1200,
                  rotateY: smoothCursorX,
                  rotateX: smoothCursorY,
                  y: scrollShiftY,
                }
          }
          className="mt-10"
        >
          <motion.div
            style={prefersReduced ? undefined : { rotateX: scrollTiltX }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:items-stretch"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={slide.id}
                  to={slide.linkTo}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[18px] border p-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] ${
                    isActive
                      ? "lg:flex-[2] border-[#DDD6FE]/80 bg-[#12101B] shadow-[0_0_32px_rgba(196,181,253,0.16)]"
                      : "lg:flex-1 border-[#C4B5FD]/30 bg-[#0C0B12]/90 hover:border-[#DDD6FE]/65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#C4B5FD]">
                      0{idx + 1} · {slide.tag}
                    </span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DDD6FE]"
                    />
                  </div>

                  <div className="my-4 h-40 w-full overflow-hidden rounded-[12px] border border-white/8 bg-[#07070A]">
                    <HardwareVisual
                      kind={slide.visual}
                      theme="dark"
                      className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="truncate text-sm font-semibold text-white">
                        {slide.title}
                      </h2>
                      <span className="shrink-0 font-mono text-xs text-[#C4B5FD] tabular-nums">
                        {slide.price}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed text-zinc-400 ${
                        isActive ? "line-clamp-2" : "line-clamp-1"
                      }`}
                    >
                      {slide.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Slide progress dots */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Select ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 bg-[#C4B5FD]"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
          <Link
            to="/explore"
            className="font-mono text-xs uppercase tracking-wider text-[#C4B5FD] hover:text-white"
          >
            Browse all hardware
          </Link>
        </div>
      </div>
    </section>
  );
}
