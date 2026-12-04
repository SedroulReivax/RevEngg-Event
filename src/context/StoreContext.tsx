import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  EXPLORE_PRODUCTS,
  PRODUCTS,
  type CatalogProduct,
  type HardwareVisualKind,
  type Product,
} from "../data/nexoraData";

export interface StoreItem {
  components?: { slot: string; id: string; name: string }[];
  id: string;
  name: string;
  brand: string;
  price?: number;
  originalPrice?: number;
  image?: string;
  imageBg?: string;
  visual?: HardwareVisualKind;
  isCatalog?: boolean;
}

export interface CartItem {
  product: StoreItem;
  quantity: number;
}

interface UserSession {
  name: string;
  email: string;
}

interface StoreContextValue {
  user: UserSession | null;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  isSignInOpen: boolean;
  openSignIn: (reason?: string) => void;
  closeSignIn: () => void;
  signInReason: string | null;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product | CatalogProduct | StoreItem, qty?: number) => void;
  updateQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function toStoreItem(product: Product | CatalogProduct | StoreItem): StoreItem {
  if ("components" in product && product.components) return { ...product };
  if ("image" in product && product.image) {
    return {
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      imageBg: product.imageBg,
      isCatalog: true,
    };
  }
  return {
    id: product.id,
    name: product.name,
    brand: product.brand,
    price: product.price,
    originalPrice: product.originalPrice,
    visual: "visual" in product ? product.visual : undefined,
    isCatalog: "isCatalog" in product ? product.isCatalog : false,
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [signInReason, setSignInReason] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const openSignIn = useCallback((reason?: string) => {
    setSignInReason(reason ?? null);
    setIsSignInOpen(true);
  }, []);

  const closeSignIn = useCallback(() => {
    setIsSignInOpen(false);
    setSignInReason(null);
  }, []);

  const signIn = useCallback(
    (email: string, name?: string) => {
      const cleanName = name?.trim() || email.split("@")[0] || "Member";
      setUser({ email, name: cleanName });
      setIsSignInOpen(false);
      setSignInReason(null);
      showToast(`Signed in as ${cleanName}`);
    },
    [showToast],
  );

  const signOut = useCallback(() => {
    setUser(null);
    setIsWishlistOpen(false);
    showToast("Signed out of nexora");
  }, [showToast]);

  const addToCart = useCallback(
    (rawProduct: Product | CatalogProduct | StoreItem, qty = 1) => {
      const product = toStoreItem(rawProduct);
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          );
        }
        return [...prev, { product, quantity: qty }];
      });
      showToast(`Added ${product.name} to cart`);
    },
    [showToast],
  );

  const updateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      if (!user) {
        openSignIn("Sign in to save hardware to your wishlist.");
        return;
      }
      const catalogHit = EXPLORE_PRODUCTS.find((p) => p.id === productId);
      const legacyHit = PRODUCTS.find((p) => p.id === productId);
      const productName = catalogHit?.name ?? legacyHit?.name ?? "item";

      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed ${productName} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        showToast(`Saved ${productName} to wishlist`);
        return [...prev, productId];
      });
    },
    [user, openSignIn, showToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const openWishlist = useCallback(() => {
    if (!user) {
      openSignIn("Sign in to access your saved wishlist.");
      return;
    }
    setIsWishlistOpen(true);
  }, [user, openSignIn]);

  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);
  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
        0,
      ),
    [cart],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      user,
      signIn,
      signOut,
      isSignInOpen,
      openSignIn,
      closeSignIn,
      signInReason,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      isWishlistOpen,
      openWishlist,
      closeWishlist,
      toastMessage,
      showToast,
    }),
    [
      user,
      signIn,
      signOut,
      isSignInOpen,
      openSignIn,
      closeSignIn,
      signInReason,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      isWishlistOpen,
      openWishlist,
      closeWishlist,
      toastMessage,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
