"use client";

import { createContext, useContext, useState } from "react";
import { ProductionPlanType, ProductionPlanDetailType } from "./types";

type ProductionPlanPageContextType = {
    selectedPlan: ProductionPlanType | null;
    setSelectedPlan: (row: ProductionPlanType | null) => void;
    selectedDetail: ProductionPlanDetailType | null;
    setSelectedDetail: (row: ProductionPlanDetailType | null) => void;
};

const ProductionPlanPageContext = createContext<ProductionPlanPageContextType>({
    selectedPlan: null,
    setSelectedPlan: () => {},
    selectedDetail: null,
    setSelectedDetail: () => {},
});

export function ProductionPlanPageProvider({ children }: { children: React.ReactNode }) {
    const [selectedPlan, setSelectedPlan] = useState<ProductionPlanType | null>(null);
    const [selectedDetail, setSelectedDetail] = useState<ProductionPlanDetailType | null>(null);

    return (
        <ProductionPlanPageContext.Provider value={{ selectedPlan, setSelectedPlan, selectedDetail, setSelectedDetail }}>
            {children}
        </ProductionPlanPageContext.Provider>
    );
}

export function useProductionPlanPage() {
    return useContext(ProductionPlanPageContext);
}