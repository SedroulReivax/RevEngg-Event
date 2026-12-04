import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

interface PromoOfferCard {
  id: string;
  heading: string;
  tag: string;
  description: string;
  minimumOrder: string;
  code: string;
}

const PROMO_OFFERS: PromoOfferCard[] = [
  {
    id: "promo-launch-special",
    heading: "NEXORA Launch Special",
    tag: "SPECIAL OFFER",
    description: "Get 10% off on your first order.",
    minimumOrder: "Minimum order: ₹5,000",
    code: "NEXORA10",
  },
  {
    id: "promo-flat-2000",
    heading: "FLAT ₹2,000 OFF",
    tag: "SPECIAL OFFER",
    description: "Get flat ₹2,000 off on orders above ₹50,000.",
    minimumOrder: "Minimum order: ₹50,000",
    code: "FLAT2000",
  },
];

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for restricted clipboard contexts below
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function OffersPage() {
  const [copiedIds, setCopiedIds] = useState<Record<string, boolean>>({});
  const timersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const handleCopyCode = async (offer: PromoOfferCard) => {
    await copyTextToClipboard(offer.code);

    if (timersRef.current[offer.id]) {
      window.clearTimeout(timersRef.current[offer.id]);
    }

    setCopiedIds((prev) => ({ ...prev, [offer.id]: true }));
    timersRef.current[offer.id] = window.setTimeout(() => {
      setCopiedIds((prev) => ({ ...prev, [offer.id]: false }));
      delete timersRef.current[offer.id];
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-[#FAFAFC] pt-28 pb-20 text-[#09090B]">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h1 className="font-sans text-[30px] font-bold leading-tight tracking-tight text-[#09090B]">
            Deals and Promotions
          </h1>
          <p className="mt-2 font-sans text-[12px] font-normal text-zinc-500">
            Unlock promotional codes and store discounts on premium electronics.
          </p>
        </header>

        <section
          aria-label="Promotional offers"
          className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {PROMO_OFFERS.map((offer) => {
            const isCopied = Boolean(copiedIds[offer.id]);
            return (
              <article
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_4px_20px_rgba(9,9,11,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-sans text-[16px] font-bold leading-snug text-[#09090B]">
                      {offer.heading}
                    </h2>
                    <span className="shrink-0 rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-600">
                      {offer.tag}
                    </span>
                  </div>

                  <p className="mt-3 font-sans text-[11px] font-normal leading-relaxed text-zinc-500">
                    {offer.description}
                  </p>
                  <p className="mt-1 font-sans text-[11px] font-normal text-zinc-500">
                    {offer.minimumOrder}
                  </p>
                </div>

                <div>
                  <div className="my-4 h-px w-full bg-zinc-200/65" />

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/70 bg-zinc-100/75 px-3.5 py-2.5">
                    <span className="font-mono text-[13px] font-semibold uppercase tracking-wider text-[#09090B]">
                      {offer.code}
                    </span>

                    <button
                      type="button"
                      onClick={() => void handleCopyCode(offer)}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6]"
                    >
                      {isCopied ? (
                        <>
                          <Check size={13} aria-hidden="true" className="text-emerald-600" />
                          <span className="text-emerald-600">COPIED</span>
                        </>
                      ) : (
                        <span>COPY CODE</span>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
