import { Link } from "react-router-dom";
import { PiArrowLeft } from "react-icons/pi";
import Footer from "../components/landing/Footer";

export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none font-body text-slate-600 dark:text-slate-300">
          <p className="lead text-lg">
            At Nivesh, we take your privacy seriously. This policy describes what personal information we collect and how we use it to provide our educational SIP reality check tools.
          </p>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">1. Information We Collect</h2>
          <p>
            When you use Nivesh, we may collect the following types of information:
          </p>
          <ul className="list-disc pl-5 space-y-2 mt-4">
            <li><strong>Email Addresses:</strong> If you subscribe to our newsletter, we securely store your email address using Firebase Firestore.</li>
            <li><strong>Usage Data:</strong> We may collect anonymous analytics data regarding how you interact with our SIP calculators to improve our UI/UX.</li>
          </ul>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">2. How We Use Information</h2>
          <p>
            Your information is used strictly to provide and improve our services. Specifically:
          </p>
          <ul className="list-disc pl-5 space-y-2 mt-4">
            <li>To send you the educational newsletters you explicitly requested.</li>
            <li>To maintain and improve the Nivesh application.</li>
            <li>We <strong>never</strong> sell your personal data to third parties.</li>
          </ul>

          <h2 className="text-xl font-bold text-ink-900 dark:text-paper-50 mt-10 mb-4">3. Data Security</h2>
          <p>
            We use Google Firebase for our backend infrastructure, ensuring enterprise-grade security for any data stored (such as subscriber emails).
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
