"use client";

import { usePage } from "../context";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        const currentYear = new Date().getFullYear();
        const yearOptions = Array.from(
            { length: currentYear - 2020 + 1 },
            (_, i) => ({ label: `${2020 + i}년`, value: String(2020 + i) })
        );
        const monthOptions = Array.from(
            { length: 12 },
            (_, i) => ({ label: `${i + 1}월`, value: String(i + 1) })
        );

        return [
            {
                id: "defYear",
                label: "년도",
                type: "select",
                filterType: "client",
                options: yearOptions,
            },
            {
                id: "defMonth",
                label: "월",
                type: "select",
                filterType: "client",
                options: monthOptions,
            },
            {
                id: "productName",
                label: "품명",
                type: "input",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}