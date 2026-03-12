"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";
import { RawMaterialType } from "./types";

interface ContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: RawMaterialType | null;
    setSelectedRow: Dispatch<SetStateAction<RawMaterialType | null>>;
}

const Context = createContext<ContextType | null>(null);

export function RawMaterialPageProvider({ children }: { children: React.ReactNode }) {
    const [selectedRow, setSelectedRow] = useState<RawMaterialType | null>(null);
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

export function useRawMaterialPage() {
    const context = useContext(Context);
    if (!context) throw new Error("useRawMaterialPage must be used within a RawMaterialPageProvider");
    return context;
}