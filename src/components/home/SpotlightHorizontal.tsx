import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PRODUCTS } from "../../data/nexoraData";
import { HardwareVisual } from "../HardwareVisual";

export function SpotlightHorizontal() {
  const trackRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const spotlightProducts = PRODUCTS.filter((p) => p.isSpotlight);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-52%"]);

  return (
    <section
      ref={trackRef}
      className="relative bg-[#07070A] text-white lg:h-[190vh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden py-16 lg:py-0">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow-code-dark">SPOTLIGHT</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Scroll-driven{" "}
                <span className="serif-accent-light font-normal">hardware</span> reel
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#C4B5FD] hover:text-white"
            >
              Inspect specs <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Desktop scroll-linked horizontal track; Mobile/tablet native horizontal swipe */}
        <div className="mt-8 overflow-x-auto px-4 sm:px-6 lg:overflow-visible lg:px-10">
          <motion.div
            style={prefersReduced || !isDesktop ? undefined : { x }}
            className="flex w-max gap-5 lg:w-max"
          >
            {spotlightProducts.map((item, idx) => (
              <Link
                key={item.id}
                to={`/explore?q=${encodeURIComponent(item.name)}`}
                className="group flex w-[285px] shrink-0 flex-col justify-between rounded-[18px] border border-[#C4B5FD]/30 bg-[#100F17] p-5 transition-colors hover:border-[#DDD6FE] sm:w-[340px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#C4B5FD]">
                      0{idx + 1} / {item.department.toUpperCase()}
                    </span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="text-zinc-500 group-hover:text-[#DDD6FE]"
                    />
                  </div>

                  <div className="mt-4 h-44 w-full overflow-hidden rounded-[12px] border border-white/8 bg-[#07070A]">
                    <HardwareVisual
                      kind={item.visual}
                      theme="dark"
                      className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    {item.specs.join(" · ")}
                  </p>
                  <p className="mt-3 font-mono text-sm font-semibold text-[#C4B5FD] tabular-nums">
                    ${item.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
