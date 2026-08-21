import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";
import { PiPulse } from "react-icons/pi";

/**
 * ProtectedRoute Wrapper
 * - While Firebase is checking the session, renders a calm brand loader (no login flash)
 * - If unauthenticated, safely redirects to /login preserving the intended destination
 * - If authenticated, renders the protected children
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-paper-50 dark:bg-ink-950 text-ink-900 dark:text-paper-50 transition-colors">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900 dark:bg-ink-800 text-marigold-500 shadow-lg animate-pulse">
          <PiPulse className="text-3xl" />
        </div>
        <p className="mt-4 font-body text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Verifying Nivesh Session...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
