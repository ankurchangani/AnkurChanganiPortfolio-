import React, { useRef } from "react";
import { motion as Motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * ThreeDCard Component
 * Wraps content in a 3D perspective wrapper. When the user hovers/moves their cursor
 * over the card, the card rotates in 3D space toward the cursor.
 */
export const ThreeDCard = ({ children, className = "", tiltMax = 12 }) => {
  const cardRef = useRef(null);

  // Motion values for normalized cursor coordinates (-0.5 to 0.5)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Map coordinate values to rotation degrees
  const rotateX = useSpring(
    useTransform(y, [0, 1], [tiltMax, -tiltMax]),
    { stiffness: 220, damping: 25 }
  );
  const rotateY = useSpring(
    useTransform(x, [0, 1], [-tiltMax, tiltMax]),
    { stiffness: 220, damping: 25 }
  );

  const rectRef = useRef(null);
  const rafRef = useRef(null);

  const handleMouseEnter = () => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (e) => {
    if (!rectRef.current) {
      if (!cardRef.current) return;
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const rect = rectRef.current;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const mouseX = (clientX - rect.left) / rect.width;
      const mouseY = (clientY - rect.top) / rect.height;
      x.set(mouseX);
      y.set(mouseY);
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div className="perspective-1000 w-full h-full">
      <Motion.div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`w-full h-full preserve-3d transition-shadow duration-300 ${className}`}
      >
        {children}
      </Motion.div>
    </div>
  );
};
