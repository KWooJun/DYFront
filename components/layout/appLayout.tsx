"use client";

import React, { createContext, useContext, useState } from "react";

// Sidebar 컨텍스트
interface SidebarContextType {
  isExpanded: boolean;
  toggle: () => void;
  setExpanded: (v: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType>({
  isExpanded: true,
  toggle: () => {},
  setExpanded: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

// AppLayout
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
  const [isExpanded, setIsExpanded] = useState(true);

  const toggle = () => setIsExpanded((prev) => !prev);

  return (
      <SidebarContext.Provider value={{ isExpanded, toggle, setExpanded: setIsExpanded }}>
        <div className={`flex min-h-screen ${className}`}>
          {sidebar}
          <main className="flex-1 overflow-x-auto">{children}</main>
        </div>
      </SidebarContext.Provider>
  );
}