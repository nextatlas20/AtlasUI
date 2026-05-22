import React from "react";

export interface TreeViewProps {
  children?: React.ReactNode;
  className?: string;
}

export function TreeView({ children, className }: TreeViewProps) {
  return <div className={["atlas-tree-view", className].filter(Boolean).join(" ")}>{children}</div>;
}

export default TreeView;
