import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  PiPulse, 
  PiTwitterLogo, 
  PiLinkedinLogo, 
  PiGithubLogo, 
  PiPaperPlaneRight,
  PiCheckCircleFill,
  PiSpinnerGap
} from "react-icons/pi";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'

  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("loading");
    try {
      const response = await fetch("http://localhost:5000/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email, 
          subscribedAt: new Date().toISOString() 
        })
      });

      if (!response.ok) throw new Error("Failed to subscribe");

      setStatus("success");
      setEmail("");
      // Reset after 3 seconds
      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      console.error("Error subscribing: ", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-paper-100/30 dark:bg-ink-950 pt-20 pb-12 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-16 border-b border-slate-200/80 dark:border-white/10">
          <div className="max-w-md">
            <h3 className="font-display text-xl font-bold text-ink-900 dark:text-paper-50">
              Smarter investing, delivered.
            </h3>
            <p className="mt-2 font-body text-sm text-slate-600 dark:text-slate-400">
              Join 10,000+ investors getting weekly insights on risk management and SIP strategies. Zero spam.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-2">
            <div className="relative w-full md:w-64">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address" 
                disabled={status === "loading" || status === "success"}
                required
                className="w-full rounded-full border border-slate-200 dark:border-white/10 bg-paper-50 dark:bg-ink-900 px-4 py-3 font-body text-sm text-ink-900 dark:text-paper-50 placeholder:text-slate-400 focus:border-marigold-500 focus:outline-none transition-colors disabled:opacity-50"
              />
            </div>
            <button 
              type="submit"
              disabled={status === "loading" || status === "success"}
              className="w-full sm:w-auto shrink-0 rounded-full bg-ink-900 dark:bg-paper-50 px-5 py-3 font-body text-sm font-semibold text-paper-50 dark:text-ink-900 transition-all hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-80 disabled:hover:scale-100"
            >
              {status === "loading" ? (
                <><PiSpinnerGap className="animate-spin text-lg" /> Subscribing...</>
              ) : status === "success" ? (
                <><PiCheckCircleFill className="text-banyan-500 text-lg" /> Subscribed!</>
              ) : status === "error" ? (
                "Try Again"
              ) : (
                <>Subscribe <PiPaperPlaneRight /></>
              )}
            </button>
          </form>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 lg:gap-12 pt-16 pb-12 border-b border-slate-200/80 dark:border-white/10">
          
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-4 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 border border-slate-200/20 dark:border-white/10 text-marigold-500 shadow-sm transition-transform group-hover:rotate-12">
                <PiPulse className="text-xl" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-ink-900 dark:text-paper-50">
                Nivesh
              </span>
            </Link>
            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Clarity for your investment journey. Helping Indian investors understand risk, maintain discipline, and achieve real-world goals with confidence.
            </p>
          </div>

          {/* Product Links */}
          <div className="col-span-1 md:col-span-3">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-paper-50">
              Product
            </p>
            <ul className="mt-4 space-y-3 font-body text-sm">
              <li>
                <a href="/#features" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <Link to="/questionnaire" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">
                  SIP Reality Check
                </Link>
              </li>
              <li>
                <a href="/#faq" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="col-span-1 md:col-span-3">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-paper-50">
              Resources
            </p>
            <ul className="mt-4 space-y-3 font-body text-sm">
              <li><Link to="/help" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">Help Center</Link></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">Investment Blog</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">API Documentation</a></li>
              <li><a href="#" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">System Status</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="col-span-1 md:col-span-2">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-paper-50">
              Legal
            </p>
            <ul className="mt-4 space-y-3 font-body text-sm">
              <li><Link to="/privacy" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/cookies" className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col items-center justify-between gap-6 sm:flex-row text-center sm:text-left text-xs text-slate-500 dark:text-slate-400">
          <p className="max-w-3xl leading-relaxed">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Disclaimer:</span>{" "}
            Nivesh provides educational insights and scenario stress-testing. It does not constitute SEBI-registered financial, investment, or tax advice. Mutual fund investments are subject to market risks; read all scheme related documents carefully.
          </p>
          <div className="flex flex-col items-center sm:items-end gap-1 shrink-0">
            <p className="font-mono">© {new Date().getFullYear()} Nivesh Inc.</p>
            <p className="text-[10px]">Made with precision in India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
