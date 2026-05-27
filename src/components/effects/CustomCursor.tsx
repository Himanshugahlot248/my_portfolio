"use client";

import React, { useEffect, useState, useRef } from "react";

export const CustomCursor: React.FC = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Core coordinates
  const mouseCoords = useRef({ x: 0, y: 0 });
  const trailCoords = useRef({ x: 0, y: 0 });
  const dotCoords = useRef({ x: 0, y: 0 });

  const trailRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Detect touch device
    const checkMobile = () => {
      const mobile =
        window.matchMedia("(max-width: 768px)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0;
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    if (isMobile) return;

    // Enable custom cursor styles
    document.documentElement.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.current.x = e.clientX;
      mouseCoords.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    // Detect clickable elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") !== null ||
        target.closest("a") !== null ||
        target.closest(".clickable-cursor") !== null ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT";
      setIsHovered(!!isClickable);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", onMouseLeave);

    // Animation Loop (using LERP for smooth glide)
    let animationFrameId: number;
    const animateCursor = () => {
      // Lerp for trailing ring (slower)
      trailCoords.current.x += (mouseCoords.current.x - trailCoords.current.x) * 0.15;
      trailCoords.current.y += (mouseCoords.current.y - trailCoords.current.y) * 0.15;

      // Lerp for center dot (faster)
      dotCoords.current.x += (mouseCoords.current.x - dotCoords.current.x) * 0.4;
      dotCoords.current.y += (mouseCoords.current.y - dotCoords.current.y) * 0.4;

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailCoords.current.x - 16}px, ${
          trailCoords.current.y - 16
        }px, 0) scale(${isHovered ? 1.5 : 1})`;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotCoords.current.x - 4}px, ${
          dotCoords.current.y - 4
        }px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animateCursor);
    };

    animateCursor();

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", checkMobile);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isMobile, isHovered, isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Trailing Outer Ring */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] transition-colors duration-300"
        style={{
          border: isHovered
            ? "1.5px solid #00FFA3"
            : "1.5px solid #00F5FF",
          boxShadow: isHovered
            ? "0 0 10px rgba(0, 255, 163, 0.4)"
            : "0 0 10px rgba(0, 245, 255, 0.3)",
          willChange: "transform",
        }}
      />
      {/* Center Glow Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] transition-transform duration-100"
        style={{
          backgroundColor: isHovered ? "#00FFA3" : "#7C3AED",
          boxShadow: isHovered
            ? "0 0 8px #00FFA3"
            : "0 0 8px #7C3AED",
          willChange: "transform",
        }}
      />
    </>
  );
};
