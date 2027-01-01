import React, { useRef, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import gsap from "gsap";

export const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const iconRef = useRef(null);
  const isDark = theme === "dark";

  useEffect(() => {
    const el = iconRef.current;
    return () => {
      if (el) gsap.killTweensOf(el);
    };
  }, []);

  const handleToggle = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (iconRef.current && !prefersReduced) {
      gsap.fromTo(
        iconRef.current,
        { rotate: -90, opacity: 0.4, scale: 0.85 },
        { rotate: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }
      );
    }
    toggleTheme();
  };

  return (
    <button
      id="theme-toggle-btn"
      onClick={handleToggle}
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center justify-center w-10 h-10 border border-border bg-transparent text-foreground hover:border-accent hover:text-accent hover:bg-card transition-colors duration-200 ${className}`}
    >
      <span ref={iconRef} className="inline-flex items-center justify-center">
        {isDark ? (
          <Sun className="w-4 h-4" strokeWidth={1.75} />
        ) : (
          <Moon className="w-4 h-4" strokeWidth={1.75} />
        )}
      </span>
    </button>
  );
};
