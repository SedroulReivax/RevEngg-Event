import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import {
  WHY_NEXORA_HEADING,
  WHY_NEXORA_STATEMENT,
  WHY_NEXORA_STATS,
} from "../../data/nexoraData";

const STATEMENT_WORDS = WHY_NEXORA_STATEMENT.split(" ");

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
  const opacity = useTransform(progress, range, [0.22, 1]);

  if (reduced) {
    return <span className="inline-block text-[#09090B]">{word}</span>;
  }

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block text-[#09090B]"
    >
      {word}
    </motion.span>
  );
}

export function WhyNexoraSection() {
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 88%", "end 52%"],
  });

  const totalWords = STATEMENT_WORDS.length;

  return (
    <section
      id="why-nexora"
      aria-labelledby="why-nexora-heading"
      className="w-full bg-white py-20 text-[#09090B] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Right-shifted shared content container for heading, statement, and 4 stats */}
        <div className="max-w-[920px] lg:ml-[14%] xl:ml-[18%]">
          <h2
            id="why-nexora-heading"
            className="font-mono text-xs font-normal tracking-[0.08em] text-[#8B5CF6] uppercase sm:text-[13px]"
          >
            {WHY_NEXORA_HEADING}
          </h2>

          <p
            ref={statementRef}
            className="mt-7 font-sans text-2xl font-bold leading-[1.24] tracking-tight text-[#09090B] text-pretty sm:mt-9 sm:text-3xl lg:text-[2.35rem]"
          >
            {STATEMENT_WORDS.map((word, idx) => {
              const start = (idx / totalWords) * 0.85;
              const end = Math.min(1, start + 0.15);
              return (
                <Fragment key={`${word}-${idx}`}>
                  {idx > 0 && " "}
                  <ScrollWord
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                    reduced={prefersReduced}
                  />
                </Fragment>
              );
            })}
          </p>

          {/* 4 Key Statistics with one continuous top divider directly connected to vertical metric separators */}
          <div className="mt-14 border-t border-[#09090B]/15 sm:mt-16 lg:mt-20">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {WHY_NEXORA_STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`flex flex-col justify-between pt-6 pb-2 sm:pt-7 ${
                    idx >= 2 ? "border-t border-[#09090B]/15 lg:border-t-0" : ""
                  } ${idx % 2 === 1 ? "border-l border-[#09090B]/15 pl-6" : "pr-6"} ${
                    idx > 0 ? "lg:border-l lg:border-[#09090B]/15 lg:pl-7" : "lg:pl-0"
                  } ${idx < WHY_NEXORA_STATS.length - 1 ? "lg:pr-7" : "lg:pr-0"}`}
                >
                  <span className="font-sans text-3xl font-bold tracking-[-0.025em] text-[#09090B] sm:text-4xl lg:text-[2.5rem]">
                    {stat.value}
                  </span>
                  <span className="mt-2 font-sans text-xs font-normal leading-snug text-[#09090B] sm:text-[13px]">
                    {stat.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
