import { cn } from "../lib/utils";

/**
 * Signature pulse-line SVG — the recurring brand motif (§0, §2).
 *
 * "A steady pulse line — flat, then one gentle even wave, repeating."
 * Used on Landing (draws once), Loading (loops), and as a divider.
 *
 * @param {'once'|'loop'|'none'} animate  Animation mode
 * @param {string} color   Stroke color (defaults to marigold-500)
 * @param {string} className  Additional wrapper classes
 */
export default function PulseLine({
  animate = "once",
  color = "#E8A33D",
  className = "",
}) {
  const pathD =
    "M0 30 H55 Q70 6 85 30 H145 Q160 6 175 30 H235 Q250 6 265 30 H325 Q340 6 355 30 H400";

  const animationStyle =
    animate === "none"
      ? {}
      : {
          strokeDasharray: 600,
          strokeDashoffset: 600,
          animation:
            animate === "once"
              ? "pulse-draw 1.2s ease-out forwards"
              : "pulse-loop 2.6s ease-in-out infinite",
        };

  return (
    <svg
      viewBox="0 0 400 60"
      fill="none"
      className={cn("w-full", className)}
      aria-hidden="true"
    >
      <path
        d={pathD}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={animationStyle}
      />
    </svg>
  );
}
