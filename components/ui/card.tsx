import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "small" | "medium" | "large";
}

export default function Card({
  children,
  className = "",
  padding = "medium",
}: CardProps) {
  const paddingClasses = {
    none: "p-0",
    small: "p-4",
    medium: "p-6",
    large: "p-8",
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
