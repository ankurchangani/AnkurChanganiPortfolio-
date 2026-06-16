import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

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

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalized position from 0 to 1
    const mouseX = (e.clientX - rect.left) / width;
    const mouseY = (e.clientY - rect.top) / height;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div className="perspective-1000 w-full h-full">
      <motion.div
        ref={cardRef}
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
      </motion.div>
    </div>
  );
};
