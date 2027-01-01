import React, { useEffect, useState } from "react";

export const Preloader = ({ onComplete }) => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (!visible) {
      if (onComplete) onComplete();
      return undefined;
    }

    document.body.style.overflow = "hidden";

    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
      if (onComplete) onComplete();
    }, 220);

    const removeTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 560);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, [onComplete, visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-background transition-opacity duration-300 ease-out"
      style={{
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "auto",
      }}
    >
      <div className="ac-loader-frame">
        <span className="ac-text">AC</span>
      </div>
    </div>
  );
};
