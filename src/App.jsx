import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Questionnaire from "./pages/Questionnaire";
import Results from "./pages/Results";
import ScrollToTop from "./components/ScrollToTop";
import NiveshSathi from "./components/NiveshSathi";
import TourOverlay from "./components/TourOverlay";
import { TourProvider } from "./lib/TourContext";

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const CookiePolicy = lazy(() => import("./pages/Cookies"));

/**
 * App root — each page handles its own layout since the dark Landing hero,
 * focused Questionnaire, and data-rich Results all need different chrome.
 * No shared Layout wrapper (§3 screen designs are all self-contained).
 */
export default function App() {
  return (
    <BrowserRouter>
      {/* TourProvider must live inside BrowserRouter so it can use useNavigate */}
      <TourProvider>
        <ScrollToTop />
        <Suspense fallback={null}>
          <Routes>
            <Route index element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="questionnaire" element={<Questionnaire />} />
            <Route path="results" element={<Results />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/help" element={<Landing />} />
          </Routes>
        </Suspense>

        {/* Floating widgets — mounted outside Routes so they persist across navigation */}
        <NiveshSathi />
        <TourOverlay />
      </TourProvider>
    </BrowserRouter>
  );
}

