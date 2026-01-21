"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface CommonCodePageContextType {
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
  selectedTree: any;
  setSelectedTree: Dispatch<SetStateAction<any>>;
}

const CommonCodePageContext = createContext<CommonCodePageContextType | null>(
  null,
);

export function CommonCodePageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedTree, setSelectedTree] = useState(null);

  const value = {
    selectedRow,
    setSelectedRow,
    selectedTree,
    setSelectedTree,
  };

  return (
    <CommonCodePageContext.Provider value={value}>
      {children}
    </CommonCodePageContext.Provider>
  );
}

export function useCommonCodePage() {
  const context = useContext(CommonCodePageContext);
  if (!context) {
    throw new Error(
      "useCommonCodePage must be used within a CommonCodePageProvider",
    );
  }
  return context;
}
