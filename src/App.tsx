import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Nav } from "./components/Nav";
import { SiteBackground } from "./components/SiteBackground";
import { RouteField } from "./components/RouteField";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { TrackPage } from "./pages/TrackPage";

/** Scroll to top on route change (but let hash anchors scroll themselves). */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <div className="relative min-h-screen text-ink-900">
      <SiteBackground />
      <RouteField />
      <a
        href="/#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-oncrimson"
      >
        Əsas məzmuna keç
      </a>
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/track" element={<TrackPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
