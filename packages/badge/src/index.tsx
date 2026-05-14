import React from "react";

export interface BadgeProps {
  children?: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return <div className={["atlas-badge", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default Badge;
