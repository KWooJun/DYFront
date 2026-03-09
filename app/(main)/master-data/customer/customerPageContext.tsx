"use client";

import { createContext, useContext, useState } from "react";
import { CustomerType } from "./types";

type CustomerPageContextType = {
  selectedRow: CustomerType | null;
  setSelectedRow: (row: CustomerType | null) => void;
  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;
};

const CustomerPageContext = createContext<CustomerPageContextType>({
  selectedRow: null,
  setSelectedRow: () => {},
  searchKeyword: "",
  setSearchKeyword: () => {},
});

export function CustomerPageProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState<CustomerType | null>(null);
  const [searchKeyword, setSearchKeyword] = useState("");

  return (
      <CustomerPageContext.Provider value={{ selectedRow, setSelectedRow, searchKeyword, setSearchKeyword }}>
        {children}
      </CustomerPageContext.Provider>
  );
}

export function useCustomerPage() {
  return useContext(CustomerPageContext);
}