"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface ReceivingRegisterPageContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const ReceivingRegisterPageContext =
  createContext<ReceivingRegisterPageContextType | null>(null);

export function ReceivingRegisterPageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedRow, setSelectedRow] = useState({});
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData: any) => {
    console.log("필터 변경:", filterData);
    setClientFilters(filterData.client);
  };

  const value = {
    clientFilters,
    facetedValues,
    setFacetedValues,
    onSearch,
    selectedRow,
    setSelectedRow,
  };

  return (
    <ReceivingRegisterPageContext.Provider value={value}>
      {children}
    </ReceivingRegisterPageContext.Provider>
  );
}

export function useReceivingRegisterPage() {
  const context = useContext(ReceivingRegisterPageContext);
  if (!context) {
    throw new Error(
      "useReceivingRegisterPage must be used within a ReceivingRegisterPageProvider",
    );
  }
  return context;
}
