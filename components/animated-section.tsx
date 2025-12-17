"use client";

import { ReactNode } from "react";
import { useScrollAnimation } from "../hooks/use-scroll-animation";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
}

export function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  const directionClasses = {
    up: "translate-y-8",
    down: "-translate-y-8",
    left: "translate-x-8",
    right: "-translate-x-8",
    fade: "",
  };

  const baseClasses = "transition-all duration-700 ease-out";
  const visibleClasses = "opacity-100 translate-y-0 translate-x-0";
  const hiddenClasses = `opacity-0 ${directionClasses[direction]}`;

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${baseClasses} ${
        isVisible ? visibleClasses : hiddenClasses
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
