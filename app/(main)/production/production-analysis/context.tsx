"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface ContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
    selectedMaterial: any;
    setSelectedMaterial: Dispatch<SetStateAction<any>>;
}

const Context = createContext<ContextType | null>(null);

export function PageProvider({ children }: { children: React.ReactNode }) {
    const [selectedRow, setSelectedRow] = useState({});
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});
    const [selectedMaterial, setSelectedMaterial] = useState<any>(null);

    const onSearch = (filterData: any) => {
        console.log("filterData", filterData); // 여기서 client 안에 defYear, defMonth 들어오는지 확인
        const clientData = { ...filterData.client };
        console.log("clientData", clientData);
        setClientFilters(clientData);
        setSelectedMaterial(null);
    };

    const value = {
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
        selectedRow,
        setSelectedRow,
        selectedMaterial,
        setSelectedMaterial,
    };

    return (
        <Context.Provider value={value}>
            {children}
        </Context.Provider>
    );
}

export function usePage() {
    const context = useContext(Context);
    if (!context) {
        throw new Error("usePage must be used within a PageProvider");
    }
    return context;
}