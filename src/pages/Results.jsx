import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PiTrendUp,
  PiShieldCheck,
  PiSparkle,
  PiArrowCounterClockwise,
  PiTranslate,
  PiPulse,
} from "react-icons/pi";
import { cn } from "../lib/utils";
import { useTheme } from "../lib/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";

/* ─────────────────────────────────────────────────────
   Chart data — pre-calculated points for crisp rendering.
   Y = 240 − (₹value / ₹9,00,000) × 210
   X spans from 50 (2026) to 540 (2036), step ≈ 98px/2yr
   ───────────────────────────────────────────────────── */
const BEST = [
  { x: 50, y: 240, label: "2026" },
  { x: 148, y: 207, label: "2028" },
  { x: 246, y: 165, label: "2030" },
  { x: 344, y: 121, label: "2032" },
  { x: 442, y: 81, label: "2034" },
  { x: 540, y: 42, label: "2036" },
];

const DOWN = [
  { x: 50, y: 240 },
  { x: 148, y: 221 },
  { x: 246, y: 193 },
  { x: 344, y: 161 },
  { x: 442, y: 128 },
  { x: 540, y: 79 },
];

/** Build a smooth cubic-bezier SVG path through the given points. */
function smoothPath(pts) {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const tension = 0.35;
    const cp1x = p1.x + ((p2.x - p0.x) * tension);
    const cp1y = p1.y + ((p2.y - p0.y) * tension);
    const cp2x = p2.x - ((p3.x - p1.x) * tension);
    const cp2y = p2.y - ((p3.y - p1.y) * tension);
    d += ` C${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }
  return d;
}

/** Close a line path into a filled area (drop to baseline, then back). */
function areaPath(pts) {
  return smoothPath(pts) + ` L${pts[pts.length - 1].x} 240 L${pts[0].x} 240 Z`;
}

const GRID_Y = [
  { y: 30, label: "₹9L" },
  { y: 82.5, label: "₹6L" },
  { y: 135, label: "₹3L" },
  { y: 187.5, label: "₹1.5L" },
];

/**
 * Results — the "aha moment" screen (§3.4).
 */
export default function Results() {
  const [lang, setLang] = useState("en");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const narratives = {
    en: "Since you said you'd feel uneasy but hold steady, this SIP fits you well for your house goal. Your downside scenario still leaves you within 80% of your target — that's a strong position.",
    hi: "चूँकि आपने कहा कि आप असहज महसूस करेंगे लेकिन डटे रहेंगे, यह SIP आपके घर के लक्ष्य के लिए अच्छा है। ख़राब स्थिति में भी आप अपने लक्ष्य के 80% के भीतर रहेंगे — यह एक मज़बूत स्थिति है।",
  };

  /* Dynamic colors for SVG (dark/light aware) */
  const gridColor = isDark ? "rgba(239,235,226,0.08)" : "#E2E1DC";
  const axisTextColor = isDark ? "rgba(239,235,226,0.45)" : "#6B7280";
  const dotStroke = isDark ? "#2A2F4C" : "#EFEBE2";

  return (
    <div className="min-h-dvh bg-paper-50 dark:bg-ink-900 transition-colors">
      {/* ── Top bar ── */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <Link to="/" className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50">
          <PiPulse className="text-2xl text-marigold-500" />
          <span className="font-display text-xl font-semibold tracking-tight">
            Nivesh
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle className="border border-slate-200 text-slate-500 hover:text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50/60 dark:hover:text-paper-50 dark:hover:bg-ink-700" />

          {/* Language toggle (§3.5) */}
          <div className="flex items-center gap-1.5 rounded-full border border-slate-200 p-1 dark:border-ink-600">
            <PiTranslate className="ml-1.5 text-sm text-slate-500 dark:text-paper-50/50" />
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                lang === "en"
                  ? "bg-ink-900 text-paper-50 dark:bg-paper-50 dark:text-ink-900"
                  : "text-slate-500 hover:text-ink-900 dark:text-paper-50/50 dark:hover:text-paper-50"
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                lang === "hi"
                  ? "bg-ink-900 text-paper-50 dark:bg-paper-50 dark:text-ink-900"
                  : "text-slate-500 hover:text-ink-900 dark:text-paper-50/50 dark:hover:text-paper-50"
              )}
            >
              हिं
            </button>
          </div>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="mx-auto max-w-3xl px-6 pb-16 pt-4 sm:px-10">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl dark:text-paper-50">
          Your SIP, honestly assessed
        </h1>
        <p className="mt-2 font-body text-sm text-slate-500 dark:text-paper-100/50">
          Here's what the numbers say about your plan.
        </p>

        {/* ── Stat Chips ── */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row">
          {/* Best case */}
          <div
            className="animate-slide-up flex flex-1 items-start gap-4 rounded-2xl bg-paper-100 p-6 shadow-card dark:bg-ink-700 dark:shadow-card-dark"
            style={{ animationDelay: "100ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-banyan-600/10 text-banyan-600">
              <PiTrendUp className="text-xl" />
            </div>
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                Best case
              </p>
              <p className="mt-1 font-mono text-3xl font-medium text-ink-900 dark:text-paper-50">
                ₹8,50,000
              </p>
              <p className="mt-0.5 font-body text-sm text-slate-500 dark:text-paper-100/50">
                by 2036
              </p>
            </div>
          </div>

          {/* Downside */}
          <div
            className="animate-slide-up flex flex-1 items-start gap-4 rounded-2xl bg-paper-100 p-6 shadow-card dark:bg-ink-700 dark:shadow-card-dark"
            style={{ animationDelay: "250ms" }}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kumkum-500/10 text-kumkum-500">
              <PiShieldCheck className="text-xl" />
            </div>
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-paper-100/50">
                Even in a bad year
              </p>
              <p className="mt-1 font-mono text-3xl font-medium text-ink-900 dark:text-paper-50">
                ₹6,90,000
              </p>
              <p className="mt-0.5 font-body text-sm text-slate-500 dark:text-paper-100/50">
                your plan still holds up
              </p>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════
            Sharp SVG Chart — financial-grade rendering
            ════════════════════════════════════════════════ */}
        <div
          className="animate-slide-up mt-8 overflow-hidden rounded-2xl bg-paper-100 p-5 shadow-card sm:p-6 dark:bg-ink-700 dark:shadow-card-dark"
          style={{ animationDelay: "400ms" }}
        >
          <svg
            viewBox="0 0 560 260"
            fill="none"
            className="h-64 w-full md:h-80"
            aria-label="Growth projection chart showing best-case and downside scenarios from 2026 to 2036"
            shapeRendering="geometricPrecision"
          >
            <defs>
              {/* Gradient fills under the curves */}
              <linearGradient id="bestGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2F6F5E" stopOpacity={isDark ? "0.25" : "0.18"} />
                <stop offset="100%" stopColor="#2F6F5E" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="downGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C1503F" stopOpacity={isDark ? "0.20" : "0.12"} />
                <stop offset="100%" stopColor="#C1503F" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* ── Y-axis labels (IBM Plex Mono, §3.4) ── */}
            {GRID_Y.map(({ y, label }) => (
              <g key={label}>
                <line
                  x1="50" y1={y} x2="540" y2={y}
                  stroke={gridColor}
                  strokeDasharray="2 6"
                />
                <text
                  x="44" y={y + 4}
                  fill={axisTextColor}
                  fontSize="10"
                  fontFamily="'IBM Plex Mono', monospace"
                  textAnchor="end"
                >
                  {label}
                </text>
              </g>
            ))}

            {/* Baseline */}
            <line x1="50" y1="240" x2="540" y2="240" stroke={gridColor} />

            {/* ── Area fills ── */}
            <path d={areaPath(BEST)} fill="url(#bestGrad)" />
            <path d={areaPath(DOWN)} fill="url(#downGrad)" />

            {/* ── Best-case line — banyan-600, solid, 2.5px (§3.4) ── */}
            <path
              d={smoothPath(BEST)}
              stroke="#2F6F5E"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* ── Downside line — kumkum-500, dashed, 2px (§3.4) ── */}
            <path
              d={smoothPath(DOWN)}
              stroke="#C1503F"
              strokeWidth="2"
              strokeDasharray="6 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* ── Data-point dots — best case ── */}
            {BEST.map((pt, i) => (
              <circle
                key={`b${i}`}
                cx={pt.x} cy={pt.y} r="3.5"
                fill="#2F6F5E"
                stroke={dotStroke}
                strokeWidth="2"
              />
            ))}

            {/* ── Data-point dots — downside ── */}
            {DOWN.map((pt, i) => (
              <circle
                key={`d${i}`}
                cx={pt.x} cy={pt.y} r="3"
                fill="#C1503F"
                stroke={dotStroke}
                strokeWidth="2"
              />
            ))}

            {/* ── X-axis labels ── */}
            {BEST.map((pt) => (
              <text
                key={pt.label}
                x={pt.x}
                y="256"
                fill={axisTextColor}
                fontSize="10"
                fontFamily="'IBM Plex Mono', monospace"
                textAnchor="middle"
              >
                {pt.label}
              </text>
            ))}

            {/* ── Legend ── */}
            <circle cx="390" cy="16" r="4" fill="#2F6F5E" />
            <text
              x="400" y="20"
              fill={axisTextColor}
              fontSize="10"
              fontFamily="'IBM Plex Mono', monospace"
            >
              Best case
            </text>
            <line
              x1="465" y1="16" x2="480" y2="16"
              stroke="#C1503F" strokeWidth="2" strokeDasharray="4 3"
            />
            <text
              x="486" y="20"
              fill={axisTextColor}
              fontSize="10"
              fontFamily="'IBM Plex Mono', monospace"
            >
              Downside
            </text>
          </svg>
        </div>

        {/* ── "Nivesh says" card ── */}
        <div
          className="animate-slide-up mt-8 rounded-2xl border-l-4 border-marigold-500 bg-paper-100 p-6 shadow-card dark:bg-ink-700 dark:shadow-card-dark"
          style={{ animationDelay: "600ms" }}
        >
          <div className="flex items-center gap-2 text-marigold-600">
            <PiSparkle className="text-lg" />
            <span className="font-body text-sm font-semibold">Nivesh says</span>
          </div>
          <p
            key={lang}
            className="animate-fade-in mt-3 font-body text-base leading-relaxed text-ink-700 md:text-lg dark:text-paper-100/80"
          >
            &ldquo;{narratives[lang]}&rdquo;
          </p>
        </div>

        {/* ── Try another — ghost button ── */}
        <div
          className="animate-slide-up mt-10 text-center"
          style={{ animationDelay: "750ms" }}
        >
          <Link
            to="/questionnaire"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 font-body text-sm font-semibold text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700"
          >
            <PiArrowCounterClockwise className="text-base" />
            Try another scenario
          </Link>
        </div>
      </main>
    </div>
  );
}
