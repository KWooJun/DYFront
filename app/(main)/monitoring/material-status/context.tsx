"use client";

import {
    createContext,
    useContext,
    useState,
    Dispatch,
    SetStateAction,
} from "react";

interface MaterialStatusContextType {
    clientFilters: any;
    facetedValues: any;
    setFacetedValues: Dispatch<SetStateAction<any>>;
    onSearch: (filterData: any) => void;
    selectedRow: any;
    setSelectedRow: Dispatch<SetStateAction<any>>;
}

const Context = createContext<MaterialStatusContextType | null>(null);

export function MaterialStatusPageProvider({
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

export function useMaterialStatusPage() {
    const context = useContext(Context);
    if (!context) {
        throw new Error(
            "useMaterialStatusPage must be used within a MaterialStatusPageProvider"
        );
    }
    return context;
}
