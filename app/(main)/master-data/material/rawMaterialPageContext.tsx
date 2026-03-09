"use client";

import { createContext, useContext, useState } from "react";
import { RawMaterialType } from "./types";

type RawMaterialPageContextType = {
    selectedRow: RawMaterialType | null;
    setSelectedRow: (row: RawMaterialType | null) => void;
};

const RawMaterialPageContext = createContext<RawMaterialPageContextType>({
    selectedRow: null,
    setSelectedRow: () => {},
});

export function RawMaterialPageProvider({ children }: { children: React.ReactNode }) {
    const [selectedRow, setSelectedRow] = useState<RawMaterialType | null>(null);
    return (
        <RawMaterialPageContext.Provider value={{ selectedRow, setSelectedRow }}>
            {children}
        </RawMaterialPageContext.Provider>
    );
}

export function useRawMaterialPage() {
    return useContext(RawMaterialPageContext);
}