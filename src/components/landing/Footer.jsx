import { Link } from "react-router-dom";
import { PiPulse, PiHeartFill } from "react-icons/pi";

export default function Footer() {
  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-paper-100/50 dark:bg-ink-950 pt-16 pb-12 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-slate-200/80 dark:border-white/10">
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 border border-slate-200/20 dark:border-white/10 text-marigold-500 shadow-sm">
                <PiPulse className="text-xl" />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-ink-900 dark:text-paper-50">
                Nivesh
              </span>
            </Link>
            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Clarity for your investment journey. Helping investors understand risk, maintain discipline, and achieve real-world goals.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="h-2 w-2 rounded-full bg-banyan-500" />
              <span>Independent & unbiased educational engine</span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-paper-50">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 font-body text-sm">
              <li>
                <a
                  href="#features"
                  onClick={(e) => handleNavClick(e, "#features")}
                  className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleNavClick(e, "#how-it-works")}
                  className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#product-preview"
                  onClick={(e) => handleNavClick(e, "#product-preview")}
                  className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors"
                >
                  Product Insights
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleNavClick(e, "#faq")}
                  className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Product & Legal (4 cols) */}
          <div className="md:col-span-4">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-paper-50">
              Tools & Legal
            </p>
            <ul className="mt-4 space-y-2.5 font-body text-sm">
              <li>
                <Link
                  to="/questionnaire"
                  className="text-marigold-600 dark:text-marigold-400 font-semibold hover:underline"
                >
                  Start SIP Check-in →
                </Link>
              </li>
              <li>
                <Link
                  to="/results"
                  className="text-slate-600 dark:text-slate-400 hover:text-marigold-600 dark:hover:text-marigold-400 transition-colors"
                >
                  Sample Results Dashboard
                </Link>
              </li>
              <li>
                <span className="text-slate-500 dark:text-slate-500 cursor-not-allowed">
                  Privacy Policy (No trackers)
                </span>
              </li>
              <li>
                <span className="text-slate-500 dark:text-slate-500 cursor-not-allowed">
                  Terms of Service
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-500 dark:text-slate-400">
          <p className="max-w-2xl leading-relaxed">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Disclaimer:</span>{" "}
            Nivesh provides educational insights and scenario stress-testing. It does not constitute SEBI-registered financial, investment, or tax advice. Mutual fund investments are subject to market risks; read all scheme related documents carefully.
          </p>
          <p className="shrink-0 font-mono">
            © {new Date().getFullYear()} Nivesh.
          </p>
        </div>
      </div>
    </footer>
  );
}
