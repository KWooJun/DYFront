import React from "react";

interface FlexItemProps {
  children: React.ReactNode;
  flex?: number | string;
  className?: string;
}

export default function FlexItem({
  children,
  flex = 1,
  className = "",
}: FlexItemProps) {
  const flexStyle = typeof flex === "number" ? { flex } : {};

  return (
    <div className={`h-full ${className}`} style={flexStyle}>
      {children}
    </div>
  );
}
