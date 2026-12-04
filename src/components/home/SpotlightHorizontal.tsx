import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EXPLORE_PRODUCTS, formatINR } from "../../data/nexoraData";
import "./SpotlightHorizontal.css";

const spotlightProducts = EXPLORE_PRODUCTS.flatMap(({ spotlight, price, ...product }) =>
  spotlight && price != null ? [{ ...product, ...spotlight, price }] : [],
).sort((a, b) => a.order - b.order);

export function SpotlightHorizontal() {
  const trackRef = useRef<HTMLDivElement | null>(null);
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

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // End flush with the last card. cqw measures the reel viewport, % the moving track.
  const x = useTransform(scrollYProgress, [0, 1], ["calc(0cqw - 0%)", "calc(100cqw - 100%)"]);

  function revealFocusedCard(event: FocusEvent<HTMLAnchorElement>) {
    const card = event.currentTarget;
    const section = trackRef.current;
    if (!section || !isDesktop || prefersReduced || !card.matches(":focus-visible")) return;

    // Let the browser finish its native focus scroll before positioning the pinned reel.
    requestAnimationFrame(() => {
      if (document.activeElement !== card) return;
      const track = card.parentElement!;
      const viewport = track.parentElement!.getBoundingClientRect();
      const bounds = card.getBoundingClientRect();
      if (bounds.left >= viewport.left && bounds.right <= viewport.right &&
          bounds.top >= 0 && bounds.bottom <= window.innerHeight) return;

      const cardCenter = bounds.left - track.getBoundingClientRect().left + bounds.width / 2;
      const progress = (cardCenter - viewport.width / 2) / (track.offsetWidth - viewport.width);
      const start = window.scrollY + section.getBoundingClientRect().top;
      window.scrollTo({
        top: start + Math.max(0, Math.min(1, progress)) * (section.offsetHeight - window.innerHeight),
        behavior: "instant",
      });
    });
  }

  return (
    <section aria-labelledby="spotlight-heading" className="spotlight bg-black text-white">
      <div ref={trackRef} className="relative lg:h-[190vh]">
        <div className="spotlight-surface py-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0">
          <div className="spotlight-layout">
            <div className="spotlight-editorial">
              <p className="eyebrow-code-dark">—— SPOTLIGHT</p>
              <h2 id="spotlight-heading" className="spotlight-heading">
                Build to be <em className="serif-accent-light block font-normal">held.</em>
              </h2>
              <p className="spotlight-copy">
                The devices our team reaches for first.<br />
                Scroll to move through them — each<br />
                opens with full spec and live stock.
              </p>
              <Link
                to="/explore"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#C4B5FD] hover:text-white"
              >
                Inspect specs <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            {/* Desktop scroll-linked track; native horizontal swipe on small screens or reduced motion. */}
            <div className="spotlight-viewport">
              <motion.div
                style={prefersReduced || !isDesktop ? undefined : { x }}
                className="spotlight-track"
              >
                {spotlightProducts.map((item) => (
                  <Link
                    key={item.id}
                    to={`/explore?q=${encodeURIComponent(item.name)}`}
                    onFocus={revealFocusedCard}
                    className="spotlight-card group rounded-[18px] border border-[#C4B5FD]/30 bg-[#100F17] transition-colors hover:border-[#DDD6FE]"
                  >
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      style={{ objectPosition: item.imagePosition }}
                      className="spotlight-photo motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                    />
                    <div className="flex items-start justify-between">
                      <span className="spotlight-index">{String(item.order).padStart(2, "0")}</span>
                      <span className="spotlight-category">{item.category}</span>
                    </div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-zinc-300 uppercase">
                      {item.brand}
                    </p>
                    <h3 className="spotlight-title">{item.name}</h3>
                    <ul className="spotlight-specs">
                      {item.specs.map((spec) => <li key={spec}>{spec}</li>)}
                    </ul>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="font-mono text-lg font-semibold tabular-nums">{formatINR(item.price)}</span>
                      <span className="spotlight-arrow">
                        <ArrowUpRight size={19} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-5 border-t border-[#6D28D9]" />
    </section>
  );
}
