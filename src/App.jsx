import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Questionnaire from "./pages/Questionnaire";
import Results from "./pages/Results";

/**
 * App root — each page handles its own layout since the dark Landing hero,
 * focused Questionnaire, and data-rich Results all need different chrome.
 * No shared Layout wrapper (§3 screen designs are all self-contained).
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="questionnaire" element={<Questionnaire />} />
        <Route path="results" element={<Results />} />
      </Routes>
    </BrowserRouter>
  );
}
