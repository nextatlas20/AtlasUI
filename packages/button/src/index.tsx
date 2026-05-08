import React from "react";

export interface ButtonProps {
  children?: React.ReactNode;
  className?: string;
}

export function Button({ children, className }: ButtonProps) {
  return <div className={["atlas-button", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default Button;
