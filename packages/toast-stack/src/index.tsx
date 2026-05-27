import React from "react";

export interface ToastStackProps {
  children?: React.ReactNode;
  className?: string;
}

export function ToastStack({ children, className }: ToastStackProps) {
  return <div className={["atlas-toast-stack", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default ToastStack;
