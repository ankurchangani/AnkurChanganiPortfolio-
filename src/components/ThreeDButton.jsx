import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Interactive Action Button with Magnetic and Spotlight Glow effects.
 * Replaces the 3D-raised depress layout with a modern hover-focused design:
 * 1. Magnetic Pull: Moves toward the mouse cursor using spring physics.
 * 2. Spotlight Glow: A radial highlight overlay follows the exact pointer path.
 * 3. Glow Shadows: Custom colored glow reflections on hover.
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
  const [isHovered, setIsHovered] = useState(false);

  // Magnetic displacement spring physics variables
  const x = useSpring(0, { stiffness: 180, damping: 15 });
  const y = useSpring(0, { stiffness: 180, damping: 15 });

  // Spotlight coordinates inside the button overlay
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    
    // Calculate magnetic pull offset (moves button up to 8px towards pointer)
    const pullX = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const pullY = (e.clientY - rect.top - rect.height / 2) * 0.2;
    x.set(pullX);
    y.set(pullY);

    // Inner glow coords
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const bgColors = {
    primary: "bg-[#141a1f] border-[#20b2a6]/40 text-white hover:border-[#20b2a6]",
    secondary: "bg-[#1f2830] border-[#242b32] text-[#20b2a6] hover:text-[#28d1c3] hover:border-[#20b2a6]/40",
    highlight: "bg-[#141a1f] border-[#f5a623]/40 text-[#f5a623] hover:border-[#f5a623]",
  };

  const glowShadows = {
    primary: "hover:shadow-[0_0_25px_rgba(32,178,166,0.45)]",
    secondary: "hover:shadow-[0_0_20px_rgba(32,178,166,0.2)]",
    highlight: "hover:shadow-[0_0_25px_rgba(245,166,35,0.4)]",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm rounded-xl",
    md: "px-6 py-2.5 text-base font-semibold rounded-2xl",
    lg: "px-8 py-3.5 text-lg font-bold rounded-2xl",
  };

  const targetColor = variant === "highlight" ? "#f5a623" : "#20b2a6";

  return (
    <motion.button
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
      <motion.div
        className="absolute -inset-px pointer-events-none rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) =>
              `radial-gradient(110px circle at ${gx}px ${gy}px, ${targetColor}28, transparent 100%)`
          ),
        }}
      />

      {/* Button content */}
      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:scale-[1.02] transition-transform duration-300">
        {children}
      </span>
    </motion.button>
  );
};
