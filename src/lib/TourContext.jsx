import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";

/**
 * Tour step definitions.
 * Each step names the route it lives on and the CSS id of the target element.
 */
export const TOUR_STEPS = [
  {
    route: "/",
    target: "#hero-cta",
    content:
      "Nivesh helps you plan SIP investments toward real financial goals. Let\u2019s take a 30-second tour so you know your way around.",
    title: "Welcome to Nivesh \ud83d\udc4b",
  },
  {
    route: "/questionnaire",
    target: "#mode-toggle",
    content:
      "Choose how you want to plan. \u201cPlan by monthly SIP\u201d tells you what your fixed investment will grow into. \u201cPlan by goal amount\u201d works backwards from a target and tells you exactly how much to invest each month.",
    title: "Pick your planning mode",
  },
  {
    route: "/questionnaire",
    target: "#gutcheck-question",
    content:
      "Be honest here \u2014 this question shapes how cautious or bold your plan will be. There\u2019s no wrong answer; it\u2019s about what you\u2019d actually do, not what sounds smart.",
    title: "The gut-check question",
  },
  {
    route: "/questionnaire",
    target: "#nivesh-sathi-btn",
    content:
      "Stuck on a term like NAV or CAGR? Tap here any time \u2014 Nivesh Sathi is an AI assistant that can explain anything or walk you through the app.",
    title: "Meet Nivesh Sathi",
  },
];

const STORAGE_KEY = "nivesh_tour_done";

const TourContext = createContext(null);

export function TourProvider({ children }) {
  const [active, setActive] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  /** Mark tour finished/skipped and deactivate */
  const endTour = useCallback((completed) => {
    setActive(false);
    try {
      localStorage.setItem(STORAGE_KEY, completed ? "completed" : "skipped");
    } catch {}
  }, []);

  /** Start (or restart) from step 0 */
  const startTour = useCallback(() => {
    setStepIndex(0);
    setActive(true);
    if (location.pathname !== TOUR_STEPS[0].route) {
      navigate(TOUR_STEPS[0].route);
    }
  }, [navigate, location.pathname]);

  /** Move to the next step, navigating routes if needed */
  const advanceStep = useCallback(
    (fromIndex) => {
      const currentIdx = typeof fromIndex === "number" ? fromIndex : stepIndex;
      const next = currentIdx + 1;
      if (next >= TOUR_STEPS.length) {
        endTour(true);
        return;
      }
      const nextStep = TOUR_STEPS[next];
      const needsNavigation = nextStep.route !== location.pathname;

      if (needsNavigation) {
        navigate(nextStep.route);
        // Wait a short duration for the new page's DOM elements to mount before Joyride activates on the target
        setTimeout(() => {
          setStepIndex(next);
        }, 200);
      } else {
        setStepIndex(next);
      }
    },
    [stepIndex, location.pathname, navigate, endTour]
  );

  // Auto-start on first visit
  useEffect(() => {
    try {
      const done = localStorage.getItem(STORAGE_KEY);
      if (!done) {
        // Small delay so the landing page mounts fully before Joyride fires
        const t = setTimeout(() => {
          setStepIndex(0);
          setActive(true);
        }, 800);
        return () => clearTimeout(t);
      }
    } catch {}
  }, []);

  return (
    <TourContext.Provider
      value={{ active, stepIndex, TOUR_STEPS, startTour, endTour, advanceStep }}
    >
      {children}
    </TourContext.Provider>
  );
}

/** Hook to consume tour state anywhere in the tree */
export function useTour() {
  return useContext(TourContext);
}

