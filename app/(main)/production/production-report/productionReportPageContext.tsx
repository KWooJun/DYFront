"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";
import { ProductionReportType } from "./types";

interface ContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedReport: ProductionReportType | null;
    setSelectedReport: Dispatch<SetStateAction<ProductionReportType | null>>;
}

const Context = createContext<ContextType | null>(null);

export function ProductionReportPageProvider({ children }: { children: React.ReactNode }) {
    const [selectedReport, setSelectedReport] = useState<ProductionReportType | null>(null);
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const onSearch = (filterData: any) => {
        setClientFilters({ ...filterData.client });
        setSelectedReport(null);
    };

    return (
        <Context.Provider value={{
            clientFilters,
            facetedValues,
            setFacetedValues,
            onSearch,
            selectedReport,
            setSelectedReport,
        }}>
            {children}
        </Context.Provider>
    );
}

export function useProductionReportPage() {
    const context = useContext(Context);
    if (!context) throw new Error("useProductionReportPage must be used within ProductionReportPageProvider");
    return context;
}