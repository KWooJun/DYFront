"use client";

import { usePage } from "../context";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "stockInOut",
                label: "입고/출고",
                type: "select",
                filterType: "client",
                options: [
                    { label: "입고", value: "입고" },
                    { label: "출고", value: "출고" },
                ],
            },
            {
                id: "inoutDate",
                label: "날짜",
                type: "date",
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
