import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { GlobalOverlays } from "./components/Overlays";
import { PointerCursor } from "./components/PointerCursor";
import { HomePage } from "./pages/HomePage";

const ExplorePage = lazy(() =>
  import("./pages/ExplorePage").then(({ ExplorePage }) => ({ default: ExplorePage })),
);
const OffersPage = lazy(() =>
  import("./pages/OffersPage").then(({ OffersPage }) => ({ default: OffersPage })),
);
const PcBuilderPage = lazy(() =>
  import("./pages/PcBuilderPage").then(({ PcBuilderPage }) => ({ default: PcBuilderPage })),
);

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTopOnRoute />
        <Navbar />
        <Suspense fallback={<main role="status" className="min-h-screen px-6 pt-24">Loading…</main>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/pc-builder" element={<PcBuilderPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
        <Footer />
        <GlobalOverlays />
        <PointerCursor />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
