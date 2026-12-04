import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { SHOWCASE_CATEGORIES } from "../data/categoriesData";
import { useStore } from "../context/StoreContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    ariaLabel: "NEXORA on Instagram",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://x.com/",
    ariaLabel: "NEXORA on Twitter",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.27 4.27 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.1a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 22.46 6Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    ariaLabel: "NEXORA on YouTube",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    ariaLabel: "NEXORA on LinkedIn",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  const navigate = useNavigate();
  const { user, openSignIn, openWishlist, cartCount, openCart, showToast } = useStore();

  const [email, setEmail] = useState("");
  const [dropFeedback, setDropFeedback] = useState<{
    type: "error" | "info";
    text: string;
  } | null>(null);

  const handleDropSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      setDropFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      showToast("Please enter a valid email address.");
      return;
    }

    setDropFeedback({
      type: "info",
      text: `Email format verified (${trimmed}) — mailing list backend is not connected in preview mode.`,
    });
    showToast("Email verified for The Drop preview");
    setEmail("");
  };

  const handleProfileClick = () => {
    if (!user) {
      openSignIn("Sign in to access your NEXORA profile.");
      return;
    }
    showToast(`Profile: ${user.name} (${user.email})`);
  };

  const handleOrdersClick = () => {
    if (!user) {
      openSignIn("Sign in to view your order history.");
      return;
    }
    showToast("No previous orders on this session.");
  };

  const handleCartClick = () => {
    if (cartCount === 0) {
      showToast("Your cart is empty — explore hardware");
      navigate("/explore");
      return;
    }
    openCart();
  };

  const handleSignInClick = () => {
    if (user) {
      showToast(`Signed in as ${user.name}`);
      return;
    }
    openSignIn();
  };

  const handleCreateAccountClick = () => {
    if (user) {
      showToast(`Signed in as ${user.name}`);
      return;
    }
    openSignIn("Create a NEXORA account session with your email and password.");
  };

  const handleContactClick = () => {
    document.getElementById("footer-contact")?.scrollIntoView({ behavior: "smooth" });
    showToast("Contact NEXORA: support@nexora.com · +91 1800-NEXORA");
  };

  const handleFaqClick = () => {
    showToast("FAQs: Ships in 24h · 7-day replacement · support@nexora.com");
  };

  const columnHeadingClass =
    "font-sans text-[13px] font-medium uppercase tracking-[0.08em] text-zinc-400";
  const columnLinkClass =
    "block w-fit text-left font-sans text-[14px] font-normal text-white transition-colors hover:text-zinc-300 focus-visible:outline-none focus-visible:underline";

  return (
    <footer aria-label="Site footer" className="w-full bg-black text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        {/* Upper Section — The Drop */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-lg">
            <h2 className="font-sans text-[36px] font-semibold leading-tight tracking-tight text-white sm:text-[40px]">
              The Drop
            </h2>
            <p className="mt-4 font-sans text-[20px] font-bold leading-snug text-white">
              One email a week
            </p>
            <p className="mt-1 font-sans text-[20px] font-normal italic leading-snug text-zinc-400">
              Only when it&apos;s worth it
            </p>
          </div>

          <div className="w-full max-w-[440px]">
            <form onSubmit={handleDropSubmit} noValidate>
              <div className="flex items-center gap-3 border-b border-zinc-700 pb-2 transition-colors focus-within:border-white">
                <label htmlFor="footer-drop-email" className="sr-only">
                  Email address for The Drop
                </label>
                <input
                  id="footer-drop-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (dropFeedback) setDropFeedback(null);
                  }}
                  placeholder="you@domain.com"
                  className="min-w-0 flex-1 bg-transparent font-sans text-[15px] text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit email for The Drop"
                  className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </form>

            {dropFeedback ? (
              <p
                role={dropFeedback.type === "error" ? "alert" : "status"}
                className={`mt-2.5 font-sans text-[12px] ${
                  dropFeedback.type === "error" ? "text-rose-400" : "text-zinc-300"
                }`}
              >
                {dropFeedback.text}
              </p>
            ) : null}

            <p className="mt-3 font-sans text-[12px] font-normal leading-relaxed text-zinc-500">
              New launches, restocks and an occasional artist. Skip this one, duffle stop,
              unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Full-Width Divider */}
        <div className="my-14 h-px w-full bg-zinc-800 sm:my-16" />

        {/* Lower Section — Four-Column Layout */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1 — Contact Information & Social Icons */}
          <div id="footer-contact">
            <ul className="space-y-4">
              <li className="flex items-start gap-3 font-sans text-[14px] font-normal text-white">
                <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-white" />
                <span>Nexora HQ, Koramangala, Bangalore 560034</span>
              </li>
              <li className="flex items-center gap-3 font-sans text-[14px] font-normal text-white">
                <Phone size={16} aria-hidden="true" className="shrink-0 text-white" />
                <span>+91 1800-NEXORA</span>
              </li>
              <li className="flex items-center gap-3 font-sans text-[14px] font-normal text-white">
                <Mail size={16} aria-hidden="true" className="shrink-0 text-white" />
                <span>support@nexora.com</span>
              </li>
            </ul>

            <div className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-zinc-700 bg-transparent text-white transition-colors hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — SHOP */}
          <div>
            <h3 className={columnHeadingClass}>SHOP</h3>
            <ul className="mt-4 space-y-3">
              {SHOWCASE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link to={category.shopHref} className={columnLinkClass}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — ACCOUNT */}
          <div>
            <h3 className={columnHeadingClass}>ACCOUNT</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <button type="button" onClick={handleProfileClick} className={columnLinkClass}>
                  Profile
                </button>
              </li>
              <li>
                <button type="button" onClick={handleOrdersClick} className={columnLinkClass}>
                  Orders
                </button>
              </li>
              <li>
                <button type="button" onClick={openWishlist} className={columnLinkClass}>
                  Wishlist
                </button>
              </li>
              <li>
                <button type="button" onClick={handleCartClick} className={columnLinkClass}>
                  Cart
                </button>
              </li>
              <li>
                <button type="button" onClick={handleSignInClick} className={columnLinkClass}>
                  Sign In
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleCreateAccountClick}
                  className={columnLinkClass}
                >
                  Create Account
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 — COMPANY */}
          <div>
            <h3 className={columnHeadingClass}>COMPANY</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link to="/#why-nexora" className={columnLinkClass}>
                  About
                </Link>
              </li>
              <li>
                <button type="button" onClick={handleContactClick} className={columnLinkClass}>
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={handleFaqClick} className={columnLinkClass}>
                  FAQ
                </button>
              </li>
              <li>
                <Link to="/offers" className={columnLinkClass}>
                  All Offers
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
