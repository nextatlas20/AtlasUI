import React from "react";

export interface ModalProps {
  children?: React.ReactNode;
  className?: string;
}

export function Modal({ children, className }: ModalProps) {
  return <div className={["atlas-modal", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default Modal;
