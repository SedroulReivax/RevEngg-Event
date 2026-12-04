import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { METRIC_STATS, SCROLL_STATEMENT_WORDS } from "../../data/nexoraData";

export function ScrollStatementAndStats() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 45%"],
  });

  const totalWords = SCROLL_STATEMENT_WORDS.length;

  return (
    <section className="bg-[#FAFAFC] py-16 text-[#09090B] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Bidirectional scroll-linked opacity text */}
        <div ref={containerRef} className="max-w-4xl">
          <p className="eyebrow-code">OUR ENGINEERING STANDARD</p>
          <p className="mt-5 text-3xl font-medium leading-[1.22] tracking-tight sm:text-4xl lg:text-5xl">
            {SCROLL_STATEMENT_WORDS.map((word, idx) => {
              const start = idx / totalWords;
              const end = (idx + 1) / totalWords;
              return (
                <ScrollWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                  reduced={Boolean(prefersReduced)}
                />
              );
            })}
          </p>
        </div>

        {/* 4 Animated Count-up Numbers */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-10 lg:grid-cols-4">
          {METRIC_STATS.map((stat) => (
            <CountUpStat
              key={stat.id}
              target={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              reduced={Boolean(prefersReduced)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ScrollWord({
  word,
  progress,
  range,
  reduced,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduced: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  if (reduced) {
    return <span className="mr-[0.28em] inline-block text-zinc-950">{word}</span>;
  }

  return (
    <motion.span
      style={{ opacity }}
      className="mr-[0.28em] inline-block text-zinc-950 will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

function CountUpStat({
  target,
  suffix,
  label,
  reduced,
}: {
  target: number;
  suffix: string;
  label: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [displayValue, setDisplayValue] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setDisplayValue(target);
      return;
    }
    if (!inView) return;

    let frameId = 0;
    const durationMs = 1100;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(Math.round(target * eased));
      if (elapsed < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, target, reduced]);

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="font-sans text-4xl font-semibold tracking-tight text-zinc-950 tabular-nums sm:text-5xl">
        {displayValue}
        <span className="serif-accent font-normal">{suffix}</span>
      </div>
      <p className="font-mono text-xs uppercase tracking-wider text-[#5B21B6]">{label}</p>
    </div>
  );
}
