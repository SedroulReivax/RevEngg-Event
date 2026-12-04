import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import { Navbar } from "./components/Navbar";
import { GlobalOverlays } from "./components/Overlays";
import { HomePage } from "./pages/HomePage";
import { ExplorePage } from "./pages/ExplorePage";
import { PcBuilderPage } from "./pages/PcBuilderPage";
import { OffersPage } from "./pages/OffersPage";

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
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
        <GlobalOverlays />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
