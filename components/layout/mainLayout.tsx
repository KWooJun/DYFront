import React from "react";

interface MainLayoutProps {
  children: React.ReactNode;
  direction?: "row" | "column";
  gap?: number;
  wrap?: boolean;
  className?: string;
}

export default function MainLayout({
  children,
  direction = "row",
  gap = 4,
  wrap = true,
  className = "",
}: MainLayoutProps) {
  const flexDirection = direction === "row" ? "flex-row" : "flex-col";
  const flexWrap = wrap ? "flex-wrap" : "flex-nowrap";

  const gapClass = {
    0: "gap-0",
    1: "gap-1",
    2: "gap-2",
    3: "gap-3",
    4: "gap-4",
    5: "gap-5",
    6: "gap-6",
    7: "gap-7",
    8: "gap-8",
    10: "gap-10",
    12: "gap-12",
    16: "gap-16",
  }[gap] || "gap-4";

  return (
    <div
      className={`flex ${flexDirection} ${flexWrap} ${gapClass} ${className}`}
    >
      {children}
    </div>
  );
}
