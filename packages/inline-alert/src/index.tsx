import React from "react";

export interface InlineAlertProps {
  children?: React.ReactNode;
  className?: string;
}

export function InlineAlert({ children, className }: InlineAlertProps) {
  return <div className={["atlas-inline-alert", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default InlineAlert;
