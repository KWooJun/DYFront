"use client";

import { createContext, useContext, useState } from "react";
import { CommonCategoryType } from "./types";

type CommonCategoryPageContextType = {
  selectedRow: CommonCategoryType | null;
  setSelectedRow: (row: CommonCategoryType | null) => void;
};

const CommonCategoryPageContext = createContext<CommonCategoryPageContextType>({
  selectedRow: null,
  setSelectedRow: () => {},
});

export function CommonCategoryPageProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState<CommonCategoryType | null>(null);
  return (
      <CommonCategoryPageContext.Provider value={{ selectedRow, setSelectedRow }}>
        {children}
      </CommonCategoryPageContext.Provider>
  );
}

export function useCommonCategoryPage() {
  return useContext(CommonCategoryPageContext);
}