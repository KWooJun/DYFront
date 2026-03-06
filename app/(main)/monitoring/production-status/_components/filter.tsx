"use client";

import { useMemo } from "react";
import { useProductionStatusPage } from "../context";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = useProductionStatusPage();

    const currentYear = new Date().getFullYear();
    const yearOptions = Array.from(
        { length: currentYear - 2020 + 1 },
        (_, i) => ({
            label: `${2020 + i}년`,
            value: String(2020 + i),
        })
    );

    const filterOptions = useMemo(() => {
        return [
            {
                id: "planYear",
                label: "계획년도",
                type: "select",
                filterType: "client",
                options: yearOptions,
                placeholder: "년도 선택",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}