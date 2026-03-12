"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";
import { ProductType } from "./types";

interface ContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: ProductType | null;
  setSelectedRow: Dispatch<SetStateAction<ProductType | null>>;
}

const Context = createContext<ContextType | null>(null);

export function ProductPageProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState<ProductType | null>(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData: any) => {
    const clientData = { ...filterData.client };
    setClientFilters(clientData);
    setSelectedRow(null);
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
      <Context.Provider value={value}>
        {children}
      </Context.Provider>
  );
}

export function useProductPage() {
  const context = useContext(Context);
  if (!context) {
    throw new Error("useProductPage must be used within a ProductPageProvider");
  }
  return context;
}