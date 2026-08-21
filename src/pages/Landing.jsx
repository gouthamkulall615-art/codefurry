import { Link } from "react-router-dom";
import { PiPulse, PiTranslate, PiArrowRight } from "react-icons/pi";
import PulseLine from "../components/PulseLine";
import ThemeToggle from "../components/ThemeToggle";

/**
 * Landing — the dark "front door" hero (§3.1).
 *
 * Full-bleed ink-900 background. Pulse-line animates once on load.
 * The dark hero stays dark regardless of theme (design intent from §3.1).
 */
export default function Landing() {
  return (
    <div className="min-h-dvh bg-ink-900 flex flex-col">
      {/* ── Nav ── */}
      <nav className="flex items-center justify-between px-6 py-5 sm:px-10">
        {/* Logo — enlarged brand mark */}
        <div className="flex items-center gap-2.5 text-paper-50">
          <PiPulse className="text-3xl text-marigold-500" />
          <span className="font-display text-2xl font-semibold tracking-tight">
            Nivesh
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <ThemeToggle className="border border-paper-50/15 text-paper-50/60 hover:text-paper-50 hover:bg-paper-50/10" />

          {/* Language toggle */}
          <button
            type="button"
            aria-label="Change language"
            className="flex items-center gap-1.5 rounded-full border border-paper-50/15 px-3 py-1.5 text-xs font-medium text-paper-50/70 transition-colors hover:border-paper-50/30 hover:text-paper-50"
          >
            <PiTranslate className="text-sm" />
            EN
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 pb-20 text-center">
        {/* Pulse-line — draws once, marigold stroke (§3.1, §5-1) */}
        <div className="mb-10 w-full max-w-md">
          <PulseLine animate="once" color="#E8A33D" />
        </div>

        {/* Headline — Bricolage 800 (§1.2 type scale) */}
        <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-tight text-paper-50 md:text-6xl">
          Know if you can actually
          <br />
          handle the ride.
        </h1>

        {/* Sub-copy — Plus Jakarta 400, slate-500 on dark bg */}
        <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-500 sm:text-lg">
          Nivesh checks your SIP against your real goals and real risk
          tolerance&nbsp;— before the market does it for you.
        </p>

        {/* CTA — marigold pill (§4 primary button pattern) */}
        <Link
          to="/questionnaire"
          className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-marigold-500 px-7 py-3.5 font-body text-base font-semibold text-ink-900 shadow-lg shadow-marigold-500/20 transition-all hover:bg-marigold-600 hover:shadow-xl hover:shadow-marigold-500/25"
        >
          Start your check-in
          <PiArrowRight className="text-lg" />
        </Link>
      </section>
    </div>
  );
}
