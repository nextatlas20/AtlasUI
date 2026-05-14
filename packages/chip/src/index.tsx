import React from "react";

export interface ChipProps {
  children?: React.ReactNode;
  className?: string;
}

export function Chip({ children, className }: ChipProps) {
  return <div className={["atlas-chip", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default Chip;
