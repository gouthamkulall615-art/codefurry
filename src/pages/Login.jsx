import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  PiArrowRight,
  PiArrowLeft,
  PiPulse,
  PiWarningCircle,
  PiCheckCircle,
  PiSignOut,
  PiSpinnerGap,
} from "react-icons/pi";
import { useAuth } from "../lib/AuthContext";
import ThemeToggle from "../components/ThemeToggle";

/**
 * Google SVG Logo component
 */
function GoogleLogo({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

/**
 * Login Page — Production-ready with Google Firebase Authentication
 */
export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, loginWithGoogle, logout, authError, setAuthError } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [localError, setLocalError] = useState("");

  // Determine redirect destination if redirected from a protected route
  const from = location.state?.from?.pathname || "/questionnaire";

  const handleGoogleSignIn = async () => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    setLocalError("");
    if (setAuthError) setAuthError(null);

    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setLocalError(err.message || "Failed to sign in with Google.");
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setLocalError("");
    } catch (err) {
      setLocalError(err.message || "Failed to sign out.");
    }
  };

  const activeError = localError || authError;

  return (
    <div className="flex min-h-dvh flex-col bg-paper-50 dark:bg-ink-950 transition-colors duration-300">
      {/* ── Top Header ── */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-ink-900 transition-colors hover:bg-paper-100 dark:border-ink-600 dark:text-paper-50 dark:hover:bg-ink-700"
          >
            <PiArrowLeft className="text-sm" />
            Back
          </button>
          <Link to="/" className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50 group hidden sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 border border-slate-200/20 dark:border-white/10 text-marigold-500 shadow-sm transition-transform group-hover:scale-105">
              <PiPulse className="text-xl" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
              Nivesh
            </span>
          </Link>
        </div>
        <ThemeToggle className="border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-ink-900 dark:hover:text-paper-50 hover:bg-paper-100 dark:hover:bg-ink-800" />
      </header>

      {/* ── Main Container ── */}
      <section className="flex flex-1 items-center justify-center px-4 sm:px-6 pb-16 pt-4">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 dark:border-white/15 bg-paper-50/90 dark:bg-ink-900/90 p-7 sm:p-10 shadow-card dark:shadow-card-dark backdrop-blur-xl transition-all duration-300">
          {isAuthenticated && user ? (
            /* ── Authenticated User State ── */
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-banyan-500/10 border-2 border-banyan-500/30 overflow-hidden shadow-inner">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <PiCheckCircle className="text-3xl text-banyan-500" />
                )}
              </div>

              <h1 className="mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
                Welcome, {user.displayName}
              </h1>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {user.email}
              </p>

              <div className="mt-6 p-4 rounded-2xl bg-paper-100/60 dark:bg-ink-800/60 border border-slate-200/60 dark:border-white/5 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Auth Status:</span>
                  <span className="font-semibold text-banyan-600 dark:text-banyan-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-banyan-500" />
                    Google Verified
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Firebase UID:</span>
                  <span className="text-slate-700 dark:text-slate-300 truncate max-w-[180px] tabular-nums font-normal">
                    {user.uid}
                  </span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  to="/questionnaire"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-marigold-500 py-3.5 text-sm font-semibold text-ink-950 shadow-md transition-all hover:bg-marigold-600 hover:shadow-lg active:scale-98"
                >
                  <span>Continue to SIP Planner</span>
                  <PiArrowRight className="text-base" />
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200/80 dark:border-white/10 bg-transparent py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-paper-100 dark:hover:bg-ink-800 transition-colors"
                >
                  <PiSignOut className="text-base" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          ) : (
            /* ── Sign-in Form State ── */
            <>
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
                  Welcome to Nivesh
                </h1>
                <p className="mt-2 text-sm font-normal text-slate-500 dark:text-slate-400">
                  Sign in with Google to save your SIP assessments and unlock customized portfolio insights.
                </p>
              </div>

              {/* Error Alert */}
              {activeError && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-2xl bg-kumkum-500/10 border border-kumkum-500/20 p-3.5 text-xs text-kumkum-500 animate-slide-in"
                >
                  <PiWarningCircle className="text-base shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{activeError}</span>
                </div>
              )}

              {/* Primary Google Login Action */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isSigningIn}
                  className="relative flex w-full items-center justify-center gap-3 rounded-full border border-slate-200/80 dark:border-white/15 bg-white dark:bg-ink-800 px-6 py-3.5 text-sm font-medium text-ink-900 dark:text-paper-50 shadow-sm transition-all duration-200 hover:bg-slate-50 dark:hover:bg-ink-750 hover:shadow-md hover:border-slate-300 dark:hover:border-white/25 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSigningIn ? (
                    <>
                      <PiSpinnerGap className="text-xl animate-spin text-marigold-500" />
                      <span>Authenticating with Google...</span>
                    </>
                  ) : (
                    <>
                      <GoogleLogo />
                      <span>Continue with Google</span>
                    </>
                  )}
                </button>
              </div>

              {/* Divider */}
              <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-slate-200/80 dark:border-white/10" />
                <span className="px-4 text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  or with email
                </span>
                <div className="flex-1 border-t border-slate-200/80 dark:border-white/10" />
              </div>

              {/* Traditional Email Form (Optional/Direct entry) */}
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleGoogleSignIn(); // Guide user to Google login
                }}
              >
                <div>
                  <label
                    htmlFor="login-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400"
                  >
                    Email address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="name@example.com"
                    className="w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-paper-100/50 dark:bg-ink-800/50 px-4 py-3 text-sm font-normal text-ink-900 placeholder:text-slate-400 transition-colors focus:border-marigold-500 focus:outline-none dark:text-paper-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSigningIn}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 dark:bg-paper-50 py-3 text-sm font-semibold text-paper-50 dark:text-ink-900 transition-all hover:bg-ink-800 dark:hover:bg-white active:scale-98 disabled:opacity-60 cursor-pointer"
                >
                  <span>Sign in with Email</span>
                  <PiArrowRight className="text-sm" />
                </button>
              </form>

              {/* Privacy Footer */}
              <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                By signing in, you agree to Nivesh&apos;s educational terms.
                <br />
                Your data is 100% private and never sold.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
