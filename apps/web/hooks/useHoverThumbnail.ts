"use client";

import { useState, useCallback } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export function useHoverThumbnail() {
  const [isHovered, setIsHovered] = useState(false);
  // hasMoved gates thumbnail mount until first onMouseMove fires,
  // preventing the x:0/y:0 flash before springs update.
  const [hasMoved, setHasMoved] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 150, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      rawX.set(e.clientX - rect.left + 24);
      rawY.set(e.clientY - rect.top - 160);
      setHasMoved(true);
    },
    [rawX, rawY]
  );

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setHasMoved(false);
  }, []);

  return {
    isHovered,
    hasMoved,
    springX,
    springY,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  };
}
