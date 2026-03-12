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
    selectedMachine: any;
    setSelectedMachine: Dispatch<SetStateAction<any>>;
    startDate: string;
    endDate: string;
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
    const [selectedMachine, setSelectedMachine] = useState<any>(null);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const onSearch = (filterData: any) => {
        const clientData = { ...filterData.client };
        const { period } = filterData.server || {};
        if (period?.startDate) setStartDate(period.startDate);
        if (period?.endDate) setEndDate(period.endDate);
        setClientFilters(clientData);
    };

    const value = {
        clientFilters,
        facetedValues,
        setFacetedValues,
        onSearch,
        selectedRow,
        setSelectedRow,
        selectedMachine,
        setSelectedMachine,
        startDate,
        endDate,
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