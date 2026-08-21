import { useRef, useEffect } from "react";
import { cn } from "../lib/utils";

/**
 * Magnetic button wrapper for high-impact CTA buttons.
 * Pulls subtly toward the cursor (max 5-8px) on hover and snaps back smoothly on leave.
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 0.25,
  maxDistance = 8,
  ...props
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      // Clamp distance
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const clampedX = distance > maxDistance ? (deltaX / distance) * maxDistance : deltaX;
      const clampedY = distance > maxDistance ? (deltaY / distance) * maxDistance : deltaY;

      el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
    };

    const handleMouseLeave = () => {
      el.style.transform = `translate3d(0px, 0px, 0)`;
      el.style.transition = "transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)";
    };

    const handleMouseEnter = () => {
      el.style.transition = "transform 0.1s ease-out";
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    el.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      el.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [strength, maxDistance]);

  return (
    <div
      ref={containerRef}
      className={cn("inline-block will-change-transform", className)}
      {...props}
    >
      {children}
    </div>
  );
}
