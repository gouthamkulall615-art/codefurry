import { Link } from "react-router-dom";
import { PiArrowLeft } from "react-icons/pi";
import Footer from "../components/landing/Footer";

export default function CookiePolicy() {
  return (
    <div className="min-h-dvh bg-paper-50 dark:bg-ink-950 text-ink-900 dark:text-paper-50 transition-colors duration-300">
      <header className="border-b border-slate-200/80 dark:border-white/10 px-6 py-5 sm:px-10">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-marigold-600 dark:text-slate-400 dark:hover:text-marigold-400 transition-colors">
          <PiArrowLeft className="text-lg" /> Back to Home
        </Link>
      </header>
      
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-marigold-500/30 bg-marigold-500/10 px-3.5 py-1.5 text-xs font-semibold text-marigold-600 dark:text-marigold-400 mb-6">
          <span>Last Updated: October 2026</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ink-900 dark:text-paper-50 mb-8">
          Cookie Policy
        </h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none font-body text-slate-600 dark:text-slate-300">
          <p className="lead text-lg">
            This Cookie Policy explains how Nivesh uses cookies and similar technologies to recognize you when you visit our website.
          </p>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">1. What are cookies?</h2>
          <p>
            Cookies are small data files that are placed on your computer or mobile device when you visit a website. They are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
          </p>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">2. Why do we use cookies?</h2>
          <p>
            We use first-party cookies for several reasons. Some cookies are required for technical reasons in order for our website to operate, and we refer to these as "essential" or "strictly necessary" cookies. For example, remembering your dark mode preference.
          </p>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">3. How can I control cookies?</h2>
          <p>
            You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
