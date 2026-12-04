import { useState } from "react";
import { ArrowUp, CheckCircle2 } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { NexoraLogo } from "../NexoraLogo";

export function TheDropSection() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      showToast("Enter a valid email address for The Drop.");
      return;
    }
    setSubmitted(true);
    showToast("You are on The Drop dispatch list");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="bg-[#050507] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-[22px] border border-[#C4B5FD]/25 bg-[#0B0A10] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="eyebrow-code-dark">THE DROP</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                First allocation on{" "}
                <span className="serif-accent-light font-normal">next-batch</span> silicon.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Restock alerts for Founders GPUs, pre-binned workstations, and limited CNC batch runs. Zero noise.
              </p>
            </div>

            <div className="w-full max-w-md">
              {submitted ? (
                <div className="flex items-center gap-3 rounded-full border border-[#C4B5FD]/40 bg-[#5B21B6]/20 px-5 py-3.5 text-sm text-[#DDD6FE]">
                  <CheckCircle2 size={18} aria-hidden="true" className="shrink-0" />
                  <span>Confirmed — we&rsquo;ll ping you when Batch 02 opens.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="the-drop-email" className="sr-only">
                    Email address for The Drop
                  </label>
                  <input
                    id="the-drop-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com…"
                    className="h-12 flex-1 rounded-full border border-white/15 bg-white/6 px-5 text-sm text-white placeholder:text-zinc-500 focus:border-[#C4B5FD] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-12 shrink-0 rounded-full bg-white px-6 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#C4B5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
                  >
                    Join The Drop
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Minimal bottom control bar (no standard footer on homepage per reference) */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-4">
              <NexoraLogo variant="on-dark" size="sm" />
              <span className="font-mono text-[11px] text-zinc-500">
                CALIBRATED HARDWARE STOREFRONT
              </span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-[#C4B5FD]/35 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#DDD6FE] transition-colors hover:bg-[#5B21B6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
