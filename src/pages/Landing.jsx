import CursorGlow from "../components/CursorGlow";
import Header from "../components/landing/Header";
import Hero from "../components/landing/Hero";
import MarqueeStrip from "../components/landing/MarqueeStrip";
import HowItWorks from "../components/landing/HowItWorks";
import Features from "../components/landing/Features";
import ProductPreview from "../components/landing/ProductPreview";
import FAQ from "../components/landing/FAQ";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/landing/Footer";

/**
 * Premium, high-converting Fintech landing page for Nivesh.
 * Features:
 * - Two-column hero with interactive dashboard mockup and cursor spotlight
 * - Ambient cursor glow and magnetic CTA interactions
 * - Infinite scrolling concept marquee with seamless loop
 * - Structured 3-step 'How it works'
 * - 6-card feature grid with cursor-following radial highlight
 * - Deep analytics product preview section
 * - Accordion FAQ
 * - High-converting final CTA
 * - Complete light and dark mode consistency across every component
 */
export default function Landing() {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-paper-50 dark:bg-ink-950 text-ink-900 dark:text-paper-50 transition-colors duration-300 relative selection:bg-marigold-500/30 selection:text-marigold-600">
      {/* Ambient cursor glow layer (desktop only, respects reduced motion) */}
      <CursorGlow />

      {/* Sticky Navigation Header with Mobile Drawer */}
      <Header />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Infinite Marquee & Credibility Strip */}
        <MarqueeStrip />

        {/* How It Works (3 Steps) */}
        <HowItWorks />

        {/* Features Grid (6 Cards) */}
        <Features />

        {/* Large Product Analytics Preview */}
        <ProductPreview />

        {/* FAQ Section */}
        <FAQ />

        {/* Final CTA Section */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
