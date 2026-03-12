"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";
import { CustomerType } from "./types";

interface ContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: CustomerType | null;
  setSelectedRow: Dispatch<SetStateAction<CustomerType | null>>;
}

const Context = createContext<ContextType | null>(null);

export function CustomerPageProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState<CustomerType | null>(null);
  const [clientFilters, setClientFilters] = useState({});
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData: any) => {
    setClientFilters({ ...filterData.client });
    setSelectedRow(null);
  };

  return (
      <Context.Provider value={{
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
        selectedRow,
        setSelectedRow,
      }}>
        {children}
      </Context.Provider>
  );
}

export function useCustomerPage() {
  const context = useContext(Context);
  if (!context) throw new Error("useCustomerPage must be used within a CustomerPageProvider");
  return context;
}