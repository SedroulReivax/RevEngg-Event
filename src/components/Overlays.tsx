import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Lock, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { CATALOG_PRODUCTS, PRODUCTS, formatINR } from "../data/nexoraData";
import { HardwareVisual } from "./HardwareVisual";

export function GlobalOverlays() {
  return (
    <>
      <SignInModal />
      <CartDrawer />
      <WishlistDrawer />
      <ToastBanner />
    </>
  );
}

function SignInModal() {
  const { isSignInOpen, closeSignIn, signIn, signInReason } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSignInOpen) {
      setEmail("");
      setPassword("");
      setError(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSignIn();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSignInOpen, closeSignIn]);

  if (!isSignInOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 4) {
      setError("Enter a valid email address and a password (4+ characters).");
      return;
    }
    setError(null);
    signIn(email.trim());
    setEmail("");
    setPassword("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm overscroll-contain"
      onClick={closeSignIn}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#C4B5FD]/25 bg-[#0C0B12] p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow-code-dark">NEXORA ACCESS</p>
            <h2 id="signin-title" className="mt-1.5 text-xl font-semibold tracking-tight">
              Sign in to <span className="lowercase">nexora</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeSignIn}
            aria-label="Close sign in dialog"
            className="rounded-full p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {signInReason ? (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#C4B5FD]/25 bg-[#5B21B6]/20 px-3.5 py-2.5 text-xs text-[#DDD6FE]">
            <Lock size={14} aria-hidden="true" className="shrink-0" />
            <span>{signInReason}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="signin-email" className="block text-xs font-medium text-zinc-300">
              Email address
            </label>
            <input
              id="signin-email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@studio.io…"
              className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#C4B5FD] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="signin-password" className="block text-xs font-medium text-zinc-300">
              Password
            </label>
            <input
              id="signin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#C4B5FD] focus:outline-none"
            />
          </div>

          {error ? (
            <p role="alert" className="text-xs text-rose-400">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-full bg-[#09090B] border border-[#C4B5FD]/40 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5B21B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
          >
            Continue to nexora
          </button>

          <button
            type="button"
            onClick={() => signIn("demo@nexora.io", "Demo Member")}
            className="w-full rounded-full border border-white/12 bg-white/5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            Quick Demo Sign-In (demo@nexora.io)
          </button>
        </form>
      </div>
    </div>
  );
}

function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cart,
    updateQty,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();
  const navigate = useNavigate();

  const inrTotal = cart.reduce(
    (sum, i) =>
      i.product.isCatalog && i.product.price != null
        ? sum + i.product.price * i.quantity
        : sum,
    0,
  );
  const usdTotal = cart.reduce(
    (sum, i) =>
      !i.product.isCatalog && i.product.price != null
        ? sum + i.product.price * i.quantity
        : sum,
    0,
  );
  const hasPriced = cart.some((i) => i.product.price != null);
  const hasUnpriced = cart.some((i) => i.product.price == null);

  const subtotalLabel = !hasPriced
    ? "Price TBD"
    : [
        inrTotal > 0 ? formatINR(inrTotal) : null,
        usdTotal > 0 ? `$${usdTotal.toLocaleString()}` : null,
      ]
        .filter(Boolean)
        .join(" + ") + (hasUnpriced ? " + TBD" : "");

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      className="fixed inset-0 z-[70] flex justify-end bg-black/60 backdrop-blur-sm overscroll-contain"
      onClick={closeCart}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-[#FAFAFC] text-[#09090B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} aria-hidden="true" className="text-[#5B21B6]" />
            <h2 className="text-base font-semibold">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-sm text-zinc-600">Your hardware bag is empty.</p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate("/explore");
                }}
                className="mt-4 rounded-full bg-[#09090B] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5B21B6]"
              >
                Go to Explore
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-3"
                >
                  <div
                    className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                    style={{ backgroundColor: product.imageBg ?? "#F3F2FA" }}
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-1.5"
                      />
                    ) : (
                      <HardwareVisual
                        kind={product.visual ?? "workstation"}
                        theme="light"
                        className="h-full w-full"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-zinc-950">{product.name}</p>
                    {product.components && <details className="text-xs text-zinc-600">
                      <summary className="cursor-pointer">View components</summary>
                      <ul>{product.components.map(part => <li key={part.slot}>{part.slot} · {part.name}</li>)}</ul>
                    </details>}
                    <p className="font-mono text-xs text-zinc-500 tabular-nums">
                      {product.price != null
                        ? product.isCatalog
                          ? formatINR(product.price)
                          : `$${product.price.toLocaleString()}`
                        : "Price TBD"}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, -1)}
                        aria-label={`Decrease ${product.name} quantity`}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 hover:bg-zinc-100"
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="min-w-5 text-center font-mono text-xs tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        aria-label={`Increase ${product.name} quantity`}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 hover:bg-zinc-100"
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="rounded-full p-1.5 text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 ? (
          <div className="border-t border-zinc-200 bg-white px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Subtotal</span>
              <span className="font-mono text-base font-semibold tabular-nums">
                {subtotalLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                clearCart();
                closeCart();
                showToast("Demo order placed — bench verification queued");
              }}
              className="mt-4 w-full rounded-full bg-[#09090B] py-3 text-sm font-medium text-white transition-colors hover:bg-[#5B21B6]"
            >
              Checkout Order
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function WishlistDrawer() {
  const { isWishlistOpen, closeWishlist, wishlistIds, toggleWishlist, addToCart } = useStore();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWishlist();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isWishlistOpen, closeWishlist]);

  if (!isWishlistOpen) return null;

  const savedCatalog = CATALOG_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const savedLegacy = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const savedProducts = [
    ...savedCatalog.map((p) => ({ item: p, isCatalog: true })),
    ...savedLegacy.map((p) => ({ item: p, isCatalog: false })),
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
      className="fixed inset-0 z-[70] flex justify-end bg-black/60 backdrop-blur-sm overscroll-contain"
      onClick={closeWishlist}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-[#FAFAFC] text-[#09090B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <Heart size={18} aria-hidden="true" className="text-[#5B21B6]" />
            <h2 className="text-base font-semibold">Saved Wishlist</h2>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            aria-label="Close wishlist"
            className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {savedProducts.length === 0 ? (
            <p className="mt-10 text-center text-sm text-zinc-600">
              No saved hardware yet. Click the heart on any product to shortlist it.
            </p>
          ) : (
            <ul className="space-y-3">
              {savedProducts.map(({ item: product, isCatalog }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-100"
                      style={{
                        backgroundColor:
                          isCatalog && "imageBg" in product && product.imageBg
                            ? product.imageBg
                            : "#FFFFFF",
                      }}
                    >
                      {"image" in product && product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <HardwareVisual
                          kind={"visual" in product ? product.visual : "workstation"}
                          theme="light"
                          className="h-full w-full"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{product.name}</p>
                      <p className="font-mono text-xs text-zinc-500 tabular-nums">
                        {product.price != null
                          ? isCatalog
                            ? formatINR(product.price)
                            : `$${product.price.toLocaleString()}`
                          : "Price TBD"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="rounded-full bg-[#09090B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#5B21B6]"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="rounded-full p-1.5 text-zinc-400 hover:text-rose-600"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-[#C4B5FD]/35 bg-[#09090B]/95 px-5 py-2.5 text-xs font-medium text-white shadow-xl backdrop-blur-md"
    >
      {toastMessage}
    </div>
  );
}
