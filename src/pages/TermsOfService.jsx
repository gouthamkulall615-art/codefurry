import { Link } from "react-router-dom";
import { PiArrowLeft } from "react-icons/pi";
import Footer from "../components/landing/Footer";

export default function TermsOfService() {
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
          Terms of Service
        </h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none font-body text-slate-600 dark:text-slate-300">
          <p className="lead text-lg">
            Welcome to Nivesh. By accessing our website, you agree to be bound by these Terms of Service.
          </p>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">1. Acceptance of Terms</h2>
          <p>
            By using Nivesh's SIP reality check tools and educational resources, you acknowledge that you have read, understood, and agree to be bound by these terms.
          </p>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">2. Educational Purposes Only</h2>
          <p>
            Nivesh provides educational insights and scenario stress-testing. <strong>It does not constitute SEBI-registered financial, investment, or tax advice.</strong> All calculations, projections, and AI-driven insights are hypothetical and designed for educational use only.
          </p>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">3. Investment Risks</h2>
          <p>
            Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. Nivesh is not liable for any financial losses incurred based on the use of our tools.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
