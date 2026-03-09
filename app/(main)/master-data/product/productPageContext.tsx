"use client";

import { createContext, useContext, useState } from "react";
import { ProductType } from "./types";

type ProductPageContextType = {
  selectedRow: ProductType | null;
  setSelectedRow: (row: ProductType | null) => void;
};

const ProductPageContext = createContext<ProductPageContextType>({
  selectedRow: null,
  setSelectedRow: () => {},
});

export function ProductPageProvider({ children }: { children: React.ReactNode }) {
  const [selectedRow, setSelectedRow] = useState<ProductType | null>(null);
  return (
      <ProductPageContext.Provider value={{ selectedRow, setSelectedRow }}>
        {children}
      </ProductPageContext.Provider>
  );
}

export function useProductPage() {
  return useContext(ProductPageContext);
}