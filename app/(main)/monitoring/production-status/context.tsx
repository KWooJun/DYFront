"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface ProductionStatusContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const Context = createContext<ProductionStatusContextType | null>(null);

export function ProductionStatusPageProvider({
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

export function useProductionStatusPage() {
    const context = useContext(Context);
    if (!context) {
        throw new Error(
            "useProductionStatusPage must be used within a ProductionStatusPageProvider"
        );
    }
    return context;
}
