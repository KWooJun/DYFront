"use client";

import { useMemo } from "react";
import { useMaterialStatusPage } from "../context";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useMaterialStatusPage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "stockCategory",
                label: "구분",
                type: "input",
                filterType: "client",
            },
            {
                id: "itemName",
                label: "품명",
                type: "input",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
