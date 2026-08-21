import { Link } from "react-router-dom";
import { PiArrowRight, PiPulse } from "react-icons/pi";
import ThemeToggle from "../components/ThemeToggle";

/**
 * Login — minimal sign-in page.
 * Fully dark-mode aware with design.md token colors.
 */
export default function Login() {
  return (
    <div className="flex min-h-dvh flex-col bg-paper-50 dark:bg-ink-900 transition-colors">
      {/* ── Nav ── */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <Link to="/" className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50">
          <PiPulse className="text-2xl text-marigold-500" />
          <span className="font-display text-xl font-semibold tracking-tight">
            Nivesh
          </span>
        </Link>
        <ThemeToggle className="border border-slate-200 text-slate-500 hover:text-ink-900 hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50/60 dark:hover:text-paper-50 dark:hover:bg-ink-700" />
      </header>

      {/* ── Card ── */}
      <section className="flex flex-1 items-center justify-center px-6 pb-16">
        <div className="w-full max-w-md rounded-2xl bg-paper-100 p-8 shadow-card dark:bg-ink-700 dark:shadow-card-dark sm:p-10">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
            Welcome back
          </h1>
          <p className="mt-2 font-body text-sm text-slate-500 dark:text-paper-100/60">
            Sign in to view your saved plans and results.
          </p>

          <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block font-body text-sm font-medium text-ink-900 dark:text-paper-50"
              >
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                className="w-full border-b-2 border-slate-200 bg-transparent pb-3 font-body text-sm text-ink-900 placeholder:text-slate-500/50 transition-colors focus:border-marigold-500 focus:outline-none dark:border-ink-600 dark:text-paper-50 dark:placeholder:text-paper-100/30"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block font-body text-sm font-medium text-ink-900 dark:text-paper-50"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                className="w-full border-b-2 border-slate-200 bg-transparent pb-3 font-body text-sm text-ink-900 placeholder:text-slate-500/50 transition-colors focus:border-marigold-500 focus:outline-none dark:border-ink-600 dark:text-paper-50 dark:placeholder:text-paper-100/30"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-marigold-500 px-6 py-3 font-body text-sm font-semibold text-ink-900 transition-colors hover:bg-marigold-600"
            >
              Sign in
              <PiArrowRight />
            </button>
          </form>

          <p className="mt-8 text-center font-body text-xs text-slate-500 dark:text-paper-100/50">
            Don&apos;t have an account?{" "}
            <Link to="/" className="font-semibold text-marigold-600 hover:underline">
              Get started
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
