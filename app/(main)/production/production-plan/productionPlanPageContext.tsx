"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";
import { ProductionPlanType, ProductionPlanDetailType } from "./types";

interface ContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedPlan: ProductionPlanType | null;
    setSelectedPlan: Dispatch<SetStateAction<ProductionPlanType | null>>;
    selectedDetail: ProductionPlanDetailType | null;
    setSelectedDetail: Dispatch<SetStateAction<ProductionPlanDetailType | null>>;
}

const Context = createContext<ContextType | null>(null);

export function ProductionPlanPageProvider({ children }: { children: React.ReactNode }) {
    const [selectedPlan, setSelectedPlan] = useState<ProductionPlanType | null>(null);
    const [selectedDetail, setSelectedDetail] = useState<ProductionPlanDetailType | null>(null);
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        setClientFilters({ ...filterData.client });
        setSelectedPlan(null);
        setSelectedDetail(null);
    };

    return (
        <Context.Provider value={{
            clientFilters,
            facetedValues,
            setFacetedValues,
            onSearch,
            selectedPlan,
            setSelectedPlan,
            selectedDetail,
            setSelectedDetail,
        }}>
            {children}
        </Context.Provider>
    );
}

export function useProductionPlanPage() {
    const context = useContext(Context);
    if (!context) throw new Error("useProductionPlanPage must be used within a ProductionPlanPageProvider");
    return context;
}