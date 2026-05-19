import React from "react";

export interface TimeSliderProps {
  children?: React.ReactNode;
  className?: string;
}

export function TimeSlider({ children, className }: TimeSliderProps) {
  return <div className={["atlas-time-slider", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default TimeSlider;
