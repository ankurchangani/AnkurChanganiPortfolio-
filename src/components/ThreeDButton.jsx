import React, { useRef } from "react";
import { motion as Motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Interactive Action Button with Magnetic and Spotlight Glow effects.
 * Adapts seamlessly to Light and Dark themes with the requested color palette.
 */
export const ThreeDButton = ({
  children,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  variant = "primary", // 'primary' | 'secondary' | 'highlight'
  size = "md", // 'sm' | 'md' | 'lg'
  ...props
}) => {
  const buttonRef = useRef(null);

  // Magnetic displacement spring physics variables
  const x = useSpring(0, { stiffness: 180, damping: 15 });
  const y = useSpring(0, { stiffness: 180, damping: 15 });

  // Spotlight coordinates inside the button overlay
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const rectRef = useRef(null);
  const rafRef = useRef(null);

  const handleMouseEnter = () => {
    if (buttonRef.current) {
      rectRef.current = buttonRef.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (e) => {
    if (!rectRef.current) {
      if (!buttonRef.current) return;
      rectRef.current = buttonRef.current.getBoundingClientRect();
    }

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const rect = rectRef.current;
      if (!rect || rect.width === 0 || rect.height === 0) return;

      // Calculate magnetic pull offset (moves button up to 8px towards pointer)
      const pullX = (clientX - rect.left - rect.width / 2) * 0.2;
      const pullY = (clientY - rect.top - rect.height / 2) * 0.2;
      x.set(pullX);
      y.set(pullY);

      // Inner glow coords
      glowX.set(clientX - rect.left);
      glowY.set(clientY - rect.top);
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    x.set(0);
    y.set(0);
  };

  const bgColors = {
    primary:
      "bg-primary text-primary-foreground border-primary/40 hover:border-primary font-medium hover:brightness-105",
    secondary:
      "bg-secondary/70 hover:bg-secondary text-foreground border-border hover:border-primary/50 hover:text-primary",
    highlight:
      "bg-accent text-accent-foreground border-accent/40 hover:border-accent font-medium hover:brightness-105",
  };

  const glowShadows = {
    primary: "hover:shadow-[0_0_25px_var(--glow-shadow)]",
    secondary: "hover:shadow-[0_0_20px_var(--glow-shadow)]",
    highlight: "hover:shadow-[0_0_25px_var(--glow-shadow)]",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm rounded-xl",
    md: "px-6 py-2.5 text-base font-semibold rounded-2xl",
    lg: "px-8 py-3.5 text-lg font-bold rounded-2xl",
  };

  return (
    <Motion.button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      className={`relative overflow-hidden border font-display transition-all duration-300 outline-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer ${bgColors[variant]} ${sizeClasses[size]} ${glowShadows[variant]} group ${className}`}
      {...props}
    >
      {/* spotlight follow-mouse layer */}
      <Motion.div
        className="absolute -inset-px pointer-events-none rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) =>
              `radial-gradient(110px circle at ${gx}px ${gy}px, color-mix(in srgb, var(--primary) 22%, transparent), transparent 100%)`
          ),
        }}
      />

      {/* Button content */}
      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:scale-[1.02] transition-transform duration-300">
        {children}
      </span>
    </Motion.button>
  );
};
