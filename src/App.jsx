import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Questionnaire from "./pages/Questionnaire";
import Results from "./pages/Results";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";
import NiveshSathi from "./components/NiveshSathi";

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const CookiePolicy = lazy(() => import("./pages/Cookies"));
const InvestorTwin = lazy(() => import("./pages/InvestorTwin"));
const FeaturesPage = lazy(() => import("./pages/FeaturesPage"));

/**
 * App root — each page handles its own layout since the dark Landing hero,
 * focused Questionnaire, and data-rich Results all need different chrome.
 * No shared Layout wrapper (§3 screen designs are all self-contained).
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route index element={<Landing />} />
          <Route path="login" element={<Login />} />
          <Route
            path="questionnaire"
            element={
              <ProtectedRoute>
                <Questionnaire />
              </ProtectedRoute>
            }
          />
          <Route
            path="results"
            element={
              <ProtectedRoute>
                <Results />
              </ProtectedRoute>
            }
          />
          <Route
            path="investor-twin"
            element={
              <ProtectedRoute>
                <InvestorTwin />
              </ProtectedRoute>
            }
          />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/help" element={<Landing />} />
        </Routes>
      </Suspense>

      {/* NiveshSathi — floating AI chat, mounted outside Routes so it
          persists and keeps its conversation state across all navigations */}
      <NiveshSathi />
    </BrowserRouter>
  );
}


