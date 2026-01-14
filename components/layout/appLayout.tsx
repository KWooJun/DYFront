import React from "react";

interface AppLayoutProps {
  sidebar: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export default function AppLayout({
  sidebar,
  children,
  className = "",
}: AppLayoutProps) {
  return (
    <div className={`flex min-h-screen ${className}`}>
      {sidebar}
      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}
