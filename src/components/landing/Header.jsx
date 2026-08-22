import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  PiPulse,
  PiTranslate,
  PiArrowRight,
  PiList,
  PiX,
  PiUserCircle,
  PiHouse,
  PiBookOpen,
  PiInfo,
  PiSparkle,
  PiQuestion,
  PiCoffee,
  PiUsers,
  PiTarget,
} from "react-icons/pi";
import { useAuth } from "../../lib/AuthContext";
import ThemeToggle from "../ThemeToggle";
import { cn } from "../../lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/", icon: PiHouse },
  { label: "Features", href: "#features", icon: PiBookOpen },
  { label: "How it works", href: "#how-it-works", icon: PiInfo },
  { label: "Insights", href: "#product-preview", icon: PiSparkle },
  { label: "FAQ", href: "#faq", icon: PiQuestion },
];

export default function Header() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePlanMode, setActivePlanMode] = useState("monthly"); // 'monthly' | 'goal'
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        setMobileMenuOpen(false);
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-paper-50/80 dark:bg-ink-950/80 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-sm"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Hamburger Trigger + Logo */}
        <div className="flex items-center gap-2.5 sm:gap-0">
          {/* Mobile Hamburger Button (Left side, matching drawer origin) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="flex sm:hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-paper-100/50 dark:bg-ink-900/50 text-ink-900 dark:text-paper-50 hover:bg-paper-200 dark:hover:bg-ink-800 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <PiX className="text-xl text-marigold-500" /> : <PiList className="text-xl" />}
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center group focus:outline-none cursor-pointer"
            aria-label="Nivesh Home"
          >
            <div className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 border border-slate-200/20 dark:border-white/10 text-marigold-500 shadow-sm transition-transform group-hover:rotate-12">
                <PiPulse className="text-xl" />
              </div>
              <span className="text-xl font-bold tracking-tight">Nivesh</span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 rounded-full border border-slate-200/60 dark:border-white/10 bg-paper-100/60 dark:bg-ink-900/60 px-3 py-1.5 backdrop-blur-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-ink-900 dark:hover:text-paper-50 hover:bg-slate-200/40 dark:hover:bg-white/5 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme toggle */}
          <ThemeToggle className="border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-ink-900 dark:hover:text-paper-50 hover:bg-paper-100 dark:hover:bg-ink-800 cursor-pointer" />

          {/* Language selector pill */}
          <div className="hidden sm:flex items-center gap-1 rounded-full border border-slate-200/80 dark:border-white/10 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 bg-paper-100/40 dark:bg-ink-900/40 cursor-default">
            <PiTranslate className="text-sm text-marigold-500" />
            <span>EN</span>
          </div>

          {/* User Profile or Sign-in Link */}
          <div className="hidden sm:flex items-center">
            {isAuthenticated && user ? (
              <Link
                to="/login"
                className="flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-white/10 bg-paper-100/50 dark:bg-ink-900/50 px-3 py-1.5 text-xs font-semibold text-ink-900 dark:text-paper-50 hover:border-marigold-500/40 transition-colors cursor-pointer"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName}
                    className="h-5 w-5 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <PiUserCircle className="text-base text-marigold-500" />
                )}
                <span className="truncate max-w-[90px]">{user.displayName}</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-ink-900 dark:hover:text-paper-50 transition-colors cursor-pointer"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Start your check-in CTA */}
          <Link
            to="/questionnaire"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-ink-900 dark:bg-paper-50 px-3 sm:px-4.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-paper-50 dark:text-ink-900 shadow-sm transition-all hover:bg-ink-800 dark:hover:bg-white hover:shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Start check-in</span>
            <PiArrowRight className="text-xs sm:text-sm text-marigold-500" />
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-sm transition-opacity duration-300 sm:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Left fixed Full-Height Sidebar Drawer */}
          <div className="fixed inset-y-0 left-0 z-50 w-72 bg-paper-50 dark:bg-ink-950 border-r border-slate-200 dark:border-white/10 flex flex-col justify-between shadow-2xl h-dvh transition-transform duration-300 transform translate-x-0 sm:hidden">
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6 scrollbar-thin">
              {/* 1. Header inside sidebar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 dark:border-white/10">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-ink-900 dark:text-paper-50 group">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 border border-slate-200/20 dark:border-white/10 text-marigold-500 shadow-sm">
                    <PiPulse className="text-xl" />
                  </div>
                  <span className="text-xl font-bold tracking-tight">Nivesh</span>
                </Link>
                <div className="flex items-center gap-2">
                  <ThemeToggle className="border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 cursor-pointer h-9 w-9 rounded-full" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-ink-900 transition-colors cursor-pointer"
                  >
                    <PiX className="text-lg" />
                  </button>
                </div>
              </div>

              {/* 2. Toggle Mode capsule */}
              <div className="bg-slate-100 dark:bg-ink-900 border border-slate-200/50 dark:border-white/5 rounded-2xl p-1 flex items-center justify-between w-full">
                <button
                  type="button"
                  onClick={() => setActivePlanMode("monthly")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all cursor-pointer",
                    activePlanMode === "monthly"
                      ? "bg-ink-900 text-white dark:bg-paper-50 dark:text-ink-900 shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-ink-900 dark:hover:text-paper-50"
                  )}
                >
                  <PiTarget className="text-sm shrink-0" />
                  <span>Monthly SIP</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActivePlanMode("goal")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all cursor-pointer",
                    activePlanMode === "goal"
                      ? "bg-ink-900 text-white dark:bg-paper-50 dark:text-ink-900 shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-ink-900 dark:hover:text-paper-50"
                  )}
                >
                  <PiUsers className="text-sm shrink-0" />
                  <span>Target Goal</span>
                </button>
              </div>

              {/* 3. Navigation List with icons */}
              <nav className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const LinkIcon = link.icon || PiHouse;
                  const isActive = 
                    (link.href === "/" && location.pathname === "/" && !location.hash) || 
                    (link.href.startsWith("#") && location.hash === link.href) ||
                    (link.href === "#features" && location.pathname === "/features");

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all cursor-pointer",
                        isActive
                          ? "bg-ink-900 text-white dark:bg-ink-800 dark:text-paper-50 shadow-sm"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-ink-800/40 hover:text-ink-900 dark:hover:text-paper-50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <LinkIcon className={cn("text-lg", isActive ? "text-marigold-500" : "text-slate-400 dark:text-slate-500")} />
                        <span>{link.label}</span>
                      </div>
                      <PiArrowRight className="text-slate-400 dark:text-slate-500 text-xs" />
                    </a>
                  );
                })}

                {/* User Account / Login inside menu */}
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all cursor-pointer",
                    location.pathname === "/login"
                      ? "bg-ink-900 text-white dark:bg-ink-800 dark:text-paper-50 shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-ink-800/40 hover:text-ink-900 dark:hover:text-paper-50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <PiUserCircle className="text-lg text-slate-400 dark:text-slate-500" />
                    <span>{isAuthenticated ? `Account (${user?.displayName || "User"})` : "Sign In"}</span>
                  </div>
                  <PiArrowRight className="text-slate-400 dark:text-slate-500 text-xs" />
                </Link>
              </nav>

              {/* 4. Support Badge capsule */}
              <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4 flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <PiCoffee className="text-xl animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-400">Support Nivesh</h4>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-500 font-medium">Keep Nivesh ads-free</p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-slate-200/60 dark:bg-white/10 my-1" />

              {/* 5. Quick Stats panel inside sidebar */}
              <div>
                <h5 className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-3 px-1">Quick Stats</h5>
                <div className="space-y-2 px-1 text-xs font-medium">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Total Simulations</span>
                    <span className="text-ink-900 dark:text-paper-50 font-mono">
                      {activePlanMode === "monthly" ? "1,245 passes" : "840 passes"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Matching Mode</span>
                    <span className="text-ink-900 dark:text-paper-50">
                      {activePlanMode === "monthly" ? "Forward Compounding" : "Target Goal Corpus"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Avg Return (shown)</span>
                    <span className="text-ink-900 dark:text-paper-50 font-mono">
                      {activePlanMode === "monthly" ? "12.0% CAGR" : "Inflation-adjusted"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Saved runs</span>
                    <span className="text-ink-900 dark:text-paper-50 font-mono">2 profiles</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Start check-in button wrapper */}
            <div className="p-5 border-t border-slate-200/60 dark:border-white/10">
              <Link
                to="/questionnaire"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-marigold-500 py-3.5 text-sm font-bold text-ink-950 shadow-md transition-transform active:scale-95 cursor-pointer"
              >
                <span>Start check-in</span>
                <PiArrowRight className="text-base" />
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
