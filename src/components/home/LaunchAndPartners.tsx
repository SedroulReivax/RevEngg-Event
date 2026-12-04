import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Copy, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { CATALOG_BRANDS, CUSTOMER_REVIEWS } from "../../data/nexoraData";

const OFFER_CODE = "NEXORA10";
const OFFER_CLOSES_AT = Date.parse("2027-01-07T16:10:00+05:30");

function getRemainingSeconds() {
  return Math.max(0, Math.ceil((OFFER_CLOSES_AT - Date.now()) / 1000));
}

function LaunchCountdown() {
  const [remaining, setRemaining] = useState(getRemainingSeconds);

  useEffect(() => {
    const interval = window.setInterval(() => {
      const next = getRemainingSeconds();
      setRemaining(next);
      if (next === 0) window.clearInterval(interval);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "DAYS", value: Math.floor(remaining / 86400) },
    { label: "HRS", value: Math.floor(remaining / 3600) % 24 },
    { label: "MIN", value: Math.floor(remaining / 60) % 60 },
    { label: "SEC", value: remaining % 60 },
  ];

  return (
    <div className="border-t border-white/15 pt-6 md:border-t-0 md:pt-0">
      <p id="offer-countdown-label" className="font-mono text-[8px] tracking-wide text-zinc-200/75">
        OFFER CLOSES IN
      </p>
      <div
        role="timer"
        aria-labelledby="offer-countdown-label"
        className="mt-3 grid grid-cols-4 gap-2 sm:gap-4"
      >
        {units.map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <span className="block text-[clamp(1.6rem,4vw,3.9rem)] leading-none font-semibold tracking-tight tabular-nums">
              {String(value).padStart(2, "0")}
            </span>
            <span className="mt-2 block font-mono text-[8px] tracking-wide text-zinc-200/75">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HumanAssistanceIcon({ size = 21 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M4 4l5.5 5.5m5 5L20 20m0-16-5.5 5.5m-5 5L4 20" />
    </svg>
  );
}

const services = [
  {
    Icon: ShieldCheck,
    title: "Sealed & Genuine",
    description: "Brand-sourced stock with serials. You can verify with the manufacturer.",
  },
  {
    Icon: Truck,
    title: "Express by Default",
    description: "Free next-day delivery in metros on orders above ₹5,000.",
  },
  {
    Icon: RotateCcw,
    title: "7-Day Replacement",
    description: "Dead on arrival or damaged in transit? We swap it, no questions.",
  },
  {
    Icon: HumanAssistanceIcon,
    title: "Humans on Call",
    description: "Real specialists, 24/7, who can tell you which model to skip.",
  },
];

export function LaunchAndPartners() {
  const [copyFeedback, setCopyFeedback] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(CUSTOMER_REVIEWS[0].id);
  const copied = copyFeedback === "Copied to clipboard";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(OFFER_CODE);
      setCopyFeedback("Copied to clipboard");
    } catch {
      setCopyFeedback("Could not copy. Select the code to copy it.");
    }
  }

  return (
    <section className="bg-[#FAFAFC] py-16 text-[#09090B] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-8 rounded-[22px] bg-linear-to-r from-[#030304] via-[#1b0d31] to-[#5B21B6] px-6 py-10 text-white sm:px-10 sm:py-12 md:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:px-12 lg:py-14">
          <div>
            <p className="font-mono text-[11px] tracking-tight text-[#DDD6FE]">
              — — NEXORA LAUNCH SPECIAL
            </p>
            <h2 className="mt-4 text-[clamp(2.65rem,5vw,5rem)] leading-[0.95] font-semibold tracking-tight">
              10% OFF
              <em className="serif-accent-light mt-1 block text-[0.9em] font-normal">your first device.</em>
            </h2>
            <p className="mt-5 text-sm text-zinc-300">
              Get 10% off your first order, minimum order ₹5,000.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-[#C4B5FD]/65 py-1 pr-1 pl-3.5">
                <code className="font-mono text-xs font-medium tracking-wide">{OFFER_CODE}</code>
                <button
                  type="button"
                  onClick={copyCode}
                  aria-label={copied ? "Copy NEXORA10 again" : "Copy NEXORA10"}
                  className="grid size-8 place-items-center rounded-full bg-white/12 text-[#DDD6FE] transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                </button>
              </div>
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-3 font-mono text-[10px] font-semibold tracking-tight text-[#09090B] transition-colors hover:bg-[#DDD6FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] sm:px-5 sm:text-xs"
              >
                START SHOPPING <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <p role="status" className="mt-2 min-h-4 text-[11px] text-[#DDD6FE]">{copyFeedback}</p>
          </div>

          <LaunchCountdown />
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4" aria-label="Nexora services">
          {services.map(({ Icon, title, description }) => (
            <li key={title} className="group">
              <span className="grid size-11 place-items-center rounded-full border border-zinc-300 text-zinc-600 transition-colors duration-200 group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED]/8 group-hover:text-[#6D28D9]">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-black">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600">{description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20">
        <div className="mx-auto flex max-w-[1400px] items-baseline justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <h2 className="eyebrow-code !tracking-tight">— AUTHORISED PARTNERS</h2>
          <p className="text-right font-mono text-[9px] tracking-tight text-zinc-500 sm:text-[11px]">
            TAP A BRAND TO FILTER THE CATALOGUE
          </p>
        </div>

        <div className="partners-marquee mt-5 overflow-hidden py-5 motion-reduce:overflow-x-auto">
          <div className="animate-marquee-left items-center">
            {[false, true].map((isDuplicate) => (
              <div
                key={String(isDuplicate)}
                aria-hidden={isDuplicate || undefined}
                className={`flex min-w-[100vw] shrink-0 items-center justify-around gap-6 px-3 sm:gap-10 sm:px-5 ${isDuplicate ? "motion-reduce:hidden" : ""}`}
              >
                {CATALOG_BRANDS.map((brand) => (
                  <Fragment key={brand}>
                    <Link
                      to={`/explore?brand=${encodeURIComponent(brand)}`}
                      tabIndex={isDuplicate ? -1 : undefined}
                      className="partner-outline-btn shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
                    >
                      <span className="partner-outline-text font-sans text-4xl font-bold tracking-tight sm:text-5xl">
                        {brand}
                      </span>
                    </Link>
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-20 grid max-w-[1400px] grid-cols-1 gap-y-5 px-4 sm:px-6 md:grid-cols-[minmax(0,18fr)_minmax(0,82fr)] md:gap-x-6 lg:px-10">
        <h2 className="eyebrow-code self-start !tracking-tight md:col-start-1 md:row-start-1">— CUSTOMERS</h2>
        <span
          aria-hidden="true"
          className="customer-quotation-mark order-1 h-13 font-serif text-[5rem] leading-none md:order-none md:col-start-2 md:row-start-1"
        >
          “”
        </span>

        <ul aria-label="Select a customer" className="space-y-2 md:col-start-1 md:row-start-2">
          {CUSTOMER_REVIEWS.map(({ id, name }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={selectedCustomer === id}
                onClick={() => setSelectedCustomer(id)}
                className="flex items-center gap-2.5 rounded-full py-1 pr-2 text-left text-sm font-semibold opacity-55 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] aria-pressed:opacity-100"
              >
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-zinc-400 font-medium text-white">
                  {name[0]}
                </span>
                {name}
              </button>
            </li>
          ))}
        </ul>

        <div aria-live="polite" aria-atomic="true" className="order-2 grid md:order-none md:col-start-2 md:row-start-2">
          {CUSTOMER_REVIEWS.map(({ id, name, quote, purchasedItem }) => (
            <figure
              key={id}
              aria-hidden={selectedCustomer !== id}
              className={`col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-200 ${selectedCustomer === id ? "visible opacity-100" : "invisible select-none opacity-0"}`}
            >
              <blockquote className="max-w-[30ch] font-serif text-[clamp(1.85rem,4vw,3.75rem)] leading-[1.08] text-[#09090B]">
                {quote}
              </blockquote>
              <figcaption className="mt-5">
                <p className="text-sm font-bold tracking-tight">{`— — — ${name.toUpperCase()}`}</p>
                <p className="mt-1.5 font-mono text-[11px] tracking-tight text-zinc-600">
                  {`BOUGHT ${purchasedItem.toUpperCase()}`}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
