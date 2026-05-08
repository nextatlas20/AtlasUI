import React from "react";

export interface TextFieldProps {
  children?: React.ReactNode;
  className?: string;
}

export function TextField({ children, className }: TextFieldProps) {
  return <div className={["atlas-text-field", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default TextField;
