"use client";

import { createContext, useContext, useState } from "react";
import { ProductionReportType } from "./types";

type ProductionReportPageContextType = {
    selectedReport: ProductionReportType | null;
    setSelectedReport: (row: ProductionReportType | null) => void;
};

const ProductionReportPageContext = createContext<ProductionReportPageContextType | null>(null);

export function ProductionReportPageProvider({ children }: { children: React.ReactNode }) {
    const [selectedReport, setSelectedReport] = useState<ProductionReportType | null>(null);
    return (
        <ProductionReportPageContext.Provider value={{ selectedReport, setSelectedReport }}>
            {children}
        </ProductionReportPageContext.Provider>
    );
}

export function useProductionReportPage() {
    const ctx = useContext(ProductionReportPageContext);
    if (!ctx) throw new Error("useProductionReportPage must be used within ProductionReportPageProvider");
    return ctx;
}