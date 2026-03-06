"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface KpiContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const Context = createContext<KpiContextType | null>(null);

export function KpiPageProvider({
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
        <Context.Provider value={value}>
            {children}
        </Context.Provider>
    );
}

export function useKpiPage() {
    const context = useContext(Context);
    if (!context) {
        throw new Error(
            "useKpiPage must be used within a KpiPageProvider"
        );
    }
    return context;
}
