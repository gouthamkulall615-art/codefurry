import { useEffect, useRef } from "react";

/**
 * Ambient cursor glow that trails the mouse with smooth interpolation.
 * Does not re-render React components — uses direct DOM transform via requestAnimationFrame.
 * Hidden on touch devices and respects reduced motion.
 */
export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    // Only run on devices with fine pointer (mouse)
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;

    const el = glowRef.current;
    if (!el) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let isHoveringInteractive = false;
    let rafId = null;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Check if hovering an interactive element (button, link, input)
      const target = e.target;
      if (target && target.closest('button, a, input, [role="button"], .interactive-glow')) {
        isHoveringInteractive = true;
      } else {
        isHoveringInteractive = false;
      }
    };

    const handleMouseLeave = () => {
      if (el) el.style.opacity = "0";
    };

    const handleMouseEnter = () => {
      if (el) el.style.opacity = "1";
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const animate = () => {
      // Lerp smoothing (4% per frame for a thick, heavy fluid feel)
      currentX += (mouseX - currentX) * 0.04;
      currentY += (mouseY - currentY) * 0.04;

      if (el) {
        // Much larger sizes to feel like an ambient fluid glow
        const size = isHoveringInteractive ? 600 : 400;
        const opacity = isHoveringInteractive ? 0.25 : 0.15;
        el.style.transform = `translate3d(${currentX - size / 2}px, ${currentY - size / 2}px, 0)`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.opacity = `${opacity}`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 blur-[100px] transition-opacity duration-700 opacity-0 will-change-transform hidden md:block mix-blend-screen dark:mix-blend-lighten"
      style={{
        width: "400px",
        height: "400px",
      }}
    />
  );
}
