import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { GlobalOverlays } from "./components/Overlays";
import { HomePage } from "./pages/HomePage";
import { ExplorePage } from "./pages/ExplorePage";
import { PcBuilderPage } from "./pages/PcBuilderPage";
import { OffersPage } from "./pages/OffersPage";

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
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/pc-builder" element={<PcBuilderPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <Footer />
        <GlobalOverlays />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
