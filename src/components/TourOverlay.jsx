import { Joyride, STATUS, ACTIONS } from "react-joyride";
import { TOUR_STEPS, useTour } from "../lib/TourContext";

/**
 * TourOverlay — renders a single Joyride step at a time, driven by TourContext.
 *
 * Why one step at a time? Joyride expects all target elements to already exist in
 * the DOM when it initialises the step list. Since steps 2–4 live on a different
 * route from step 1, we feed Joyride exactly one step so the target is always
 * present when Joyride looks for it.
 */
export default function TourOverlay() {
  const { active, stepIndex, advanceStep, endTour } = useTour();

  if (!active) return null;

  const step = TOUR_STEPS[stepIndex];
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  const joyrideSteps = [
    {
      target: step.target,
      title: step.title,
      content: step.content,
      disableBeacon: true,
      placement: "auto",
    },
  ];

  const handleCallback = (data) => {
    console.log("Joyride callback:", data);
    const { status, action, type } = data;

    if (status === STATUS.SKIPPED || action === ACTIONS.CLOSE || action === "close") {
      endTour(false);
      return;
    }

    if (type === "error:target_not_found") {
      console.warn("Tour target not found, skipping/advancing step:", TOUR_STEPS[stepIndex]);
      advanceStep(stepIndex);
      return;
    }

    if (action === ACTIONS.NEXT || action === "next" || status === STATUS.FINISHED) {
      advanceStep(stepIndex);
    }
  };

  return (
    <Joyride
      key={stepIndex} // remount for each step so Joyride resets cleanly
      steps={joyrideSteps}
      run={active}
      stepIndex={0}
      continuous
      showSkipButton
      disableScrolling={false}
      scrollToFirstStep
      locale={{
        back: "Back",
        next: "Next",
        skip: "Skip tour",
        last: isLast ? "Finish" : "Next",
        close: "Close",
      }}
      styles={{
        options: {
          primaryColor: "#E8A33D", // marigold-500
          textColor: "#1a1a2e",    // ink-900
          backgroundColor: "#fdfaf5", // paper-50
          arrowColor: "#fdfaf5",
          overlayColor: "rgba(0, 0, 0, 0.55)",
          zIndex: 9999,
          spotlightRadius: 14,
        },
        tooltip: {
          borderRadius: "16px",
          padding: "20px 24px",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "14px",
          lineHeight: "1.6",
          boxShadow: "0 20px 40px rgba(0,0,0,0.18)",
        },
        tooltipTitle: {
          fontSize: "15px",
          fontWeight: "700",
          marginBottom: "8px",
          color: "#1a1a2e",
        },
        tooltipContent: {
          color: "#44444f",
          padding: "0",
        },
        tooltipFooter: {
          marginTop: "16px",
        },
        buttonPrimary: {
          borderRadius: "99px",
          padding: "8px 20px",
          fontSize: "13px",
          fontWeight: "600",
          backgroundColor: "#E8A33D",
          color: "#1a1a2e",
        },
        buttonSkip: {
          borderRadius: "99px",
          padding: "8px 16px",
          fontSize: "12px",
          color: "#8888a0",
        },
      }}
      callback={handleCallback}
    />
  );
}
