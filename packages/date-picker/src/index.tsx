import React from "react";

export interface DatePickerProps {
  children?: React.ReactNode;
  className?: string;
}

export function DatePicker({ children, className }: DatePickerProps) {
  return <div className={["atlas-date-picker", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default DatePicker;
