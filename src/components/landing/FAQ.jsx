import { useState } from "react";
import { PiCaretDown } from "react-icons/pi";
import { useInView } from "../../lib/useInView";
import { cn } from "../../lib/utils";

const FAQS = [
  {
    q: "How does Nivesh evaluate my SIP differently than regular calculators?",
    a: "Standard calculators use a single constant return rate (e.g. 12% every year). Nivesh factors in real-world volatility, historical market drawdowns (like 2008 & 2020), your investment horizon, and your emotional reaction to market drops to calculate your true probability of success.",
  },
  {
    q: "Is my personal and financial information stored or sold?",
    a: "No. Nivesh runs calculations privately in your session. We do not require phone numbers, bank logins, or Aadhaar, and your responses are never sold to mutual fund distributors or telemarketers.",
  },
  {
    q: "Can Nivesh help if I haven't started investing yet?",
    a: "Yes! Nivesh is designed especially for new and early investors to calibrate the right monthly contribution and asset mix before making their first deposit.",
  },
  {
    q: "Does Nivesh recommend specific mutual fund schemes or stocks?",
    a: "No. Nivesh focuses on financial physics — asset allocation, discipline, drawdown tolerance, and horizon alignment — giving you an unbiased framework without pushing specific commission-based products.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);
  const [ref, inView] = useInView();

  return (
    <section id="faq" ref={ref} className="py-12 sm:py-16 relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-paper-100 dark:bg-ink-900 border border-slate-200 dark:border-white/10 px-3.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span>Got Questions?</span>
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-ink-900 dark:text-paper-50 leading-[1.18]">
            Frequently asked questions
          </h2>
          <p className="mt-3.5 text-base sm:text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-300">
            Everything you need to know about Nivesh and the methodology behind our reality checks.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className={cn(
                  "rounded-2xl border border-slate-200/80 dark:border-white/10 bg-paper-50 dark:bg-ink-900 overflow-hidden transition-all duration-200",
                  isOpen ? "shadow-card dark:shadow-card-dark border-marigold-500/30" : "",
                  inView ? "animate-slide-up" : "opacity-0"
                )}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between p-5 sm:p-6 text-left text-base sm:text-lg font-semibold text-ink-900 dark:text-paper-50 transition-colors hover:text-marigold-600 dark:hover:text-marigold-400 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{faq.q}</span>
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-100 dark:bg-ink-800 text-slate-600 dark:text-slate-300 transition-transform duration-200",
                      isOpen ? "rotate-180 bg-marigold-500/15 text-marigold-600 dark:text-marigold-400" : ""
                    )}
                  >
                    <PiCaretDown />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm font-normal leading-relaxed text-slate-600 dark:text-slate-300 border-t border-slate-200/40 dark:border-white/5 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
