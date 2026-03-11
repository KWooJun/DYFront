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
}

const Context = createContext<ContextType | null>(null);

export function PageProvider({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    const [selectedRow, setSelectedRow] = useState({});
    const [clientFilters, setClientFilters] = useState({});
    const [facetedValues, setFacetedValues] = useState({});

    const [rawData, setRawData] = useState<any[]>([]);
    const [filteredData, setFilteredData] = useState<any[]>([]);

    const onSearch = (filterData: any) => {
        const clientData = { ...filterData.client };
        setClientFilters(clientData);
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

export function usePage() {
    const context = useContext(Context);
    if (!context) {
        throw new Error(
            "usePage must be used within a PageProvider"
        );
    }
    return context;
}
