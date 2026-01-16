"use client";

import {
  createContext,
  useContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface CustomerPageContextType {
  clientFilters: any;
  facetedValues: any;
  setFacetedValues: Dispatch<SetStateAction<any>>;
  onSearch: (filterData: any) => void;
  selectedRow: any;
  setSelectedRow: Dispatch<SetStateAction<any>>;
}

const CustomerPageContext = createContext<CustomerPageContextType | null>(null);

export function CustomerPageProvider({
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
    <CustomerPageContext.Provider value={value}>
      {children}
    </CustomerPageContext.Provider>
  );
}

export function useCustomerPage() {
  const context = useContext(CustomerPageContext);
  if (!context) {
    throw new Error(
      "useCustomerPage must be used within a CustomerPageProvider"
    );
  }
  return context;
}
