// src/components/SpotlightCard.jsx
// Interactive card shell with a mouse-tracking radial spotlight glow & border highlight.
import { useRef } from "react";
import { motion } from "framer-motion";

export default function SpotlightCard({
  as: Tag = "div",
  children,
  className = "",
  style,
  spotlightColor = "rgba(0, 229, 255, 0.11)",
  ...rest
}) {
  const hostRef = useRef(null);
  const MotionTag = motion[Tag] || motion.div;

  const handleMouseMove = (e) => {
    const el = hostRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--card-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--card-y", `${e.clientY - rect.top}px`);
    el.style.setProperty("--spot-color", spotlightColor);
  };

  return (
    <MotionTag
      ref={hostRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${className}`.trim()}
      style={{ position: "relative", overflow: "hidden", ...style }}
      {...rest}
    >
      <div className="spotlight-card-glow" aria-hidden="true" />
      <div style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </MotionTag>
  );
}

