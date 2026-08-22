import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  PiPulse,
  PiTranslate,
  PiArrowRight,
  PiList,
  PiX,
  PiUserCircle,
} from "react-icons/pi";
import { useAuth } from "../../lib/AuthContext";
import ThemeToggle from "../ThemeToggle";
import { cn } from "../../lib/utils";
import { useTour } from "../../lib/TourContext";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Insights", href: "#product-preview" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { startTour } = useTour();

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
        {/* Left: Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-ink-900 dark:text-paper-50 group focus:outline-none"
          aria-label="Nivesh Home"
        >
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-ink-900 dark:bg-ink-800 border border-slate-200/20 dark:border-white/10 text-marigold-500 shadow-sm transition-transform group-hover:scale-105">
            <PiPulse className="text-xl sm:text-2xl" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50">
              Nivesh
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 rounded-full border border-slate-200/60 dark:border-white/10 bg-paper-100/60 dark:bg-ink-900/60 px-3 py-1.5 backdrop-blur-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-ink-900 dark:hover:text-paper-50 hover:bg-slate-200/40 dark:hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Theme toggle */}
          <ThemeToggle className="border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-ink-900 dark:hover:text-paper-50 hover:bg-paper-100 dark:hover:bg-ink-800" />

          {/* Language selector pill */}
          <div className="flex items-center gap-1 rounded-full border border-slate-200/80 dark:border-white/10 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 bg-paper-100/40 dark:bg-ink-900/40">
            <PiTranslate className="text-sm text-marigold-500" />
            <span>EN</span>
          </div>

          {/* User Profile or Sign-in Link */}
          {isAuthenticated && user ? (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-white/10 bg-paper-100/50 dark:bg-ink-900/50 px-3 py-1.5 text-xs font-semibold text-ink-900 dark:text-paper-50 hover:border-marigold-500/40 transition-colors"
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
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-ink-900 dark:hover:text-paper-50 transition-colors"
            >
              Sign In
            </Link>
          )}

          {/* Take a tour */}
          <button
            type="button"
            onClick={startTour}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 underline underline-offset-2 hover:text-ink-900 dark:hover:text-paper-50 transition-colors"
          >
            Take a tour
          </button>

          {/* Start your check-in CTA */}
          <Link
            to="/questionnaire"
            className="inline-flex items-center gap-2 rounded-full bg-ink-900 dark:bg-paper-50 px-4.5 py-2 text-sm font-semibold text-paper-50 dark:text-ink-900 shadow-sm transition-all hover:bg-ink-800 dark:hover:bg-white hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start check-in</span>
            <PiArrowRight className="text-sm text-marigold-500" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <ThemeToggle className="border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 dark:border-white/10 bg-paper-100/50 dark:bg-ink-900/50 text-ink-900 dark:text-paper-50"
          >
            {mobileMenuOpen ? <PiX className="text-xl" /> : <PiList className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden fixed inset-x-0 top-16 z-50 border-b border-slate-200 dark:border-white/10 bg-paper-50/95 dark:bg-ink-950/95 backdrop-blur-xl px-6 py-6 shadow-2xl transition-all animate-slide-in">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-ink-900 dark:text-paper-50 hover:bg-paper-100 dark:hover:bg-ink-800/60 transition-colors"
              >
                <span>{link.label}</span>
                <PiArrowRight className="text-slate-400 text-sm" />
              </a>
            ))}

            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-ink-900 dark:text-paper-50 hover:bg-paper-100 dark:hover:bg-ink-800/60 transition-colors"
            >
              <span>{isAuthenticated ? `Account (${user?.displayName})` : "Sign In"}</span>
              <PiArrowRight className="text-slate-400 text-sm" />
            </Link>

            <div className="my-2 h-px bg-slate-200/60 dark:bg-white/10" />

            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); startTour(); }}
              className="flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-medium text-slate-500 dark:text-slate-400 underline underline-offset-2 hover:text-ink-900 dark:hover:text-paper-50 transition-colors"
            >
              Take a tour
            </button>

            <Link
              to="/questionnaire"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-marigold-500 py-3.5 text-sm sm:text-base font-semibold text-ink-950 shadow-md transition-transform active:scale-95"
            >
              <span>Start your check-in</span>
              <PiArrowRight className="text-base" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
