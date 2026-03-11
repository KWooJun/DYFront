"use client";

import { usePage } from "../context";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "sopCode",
                label: "SOP코드",
                type: "input",
                filterType: "client",
            },
            {
                id: "sopName",
                label: "SOP명",
                type: "input",
                filterType: "client",
            },
            {
                id: "isUsed",
                label: "사용여부",
                type: "select",
                filterType: "client",
                options: [
                    { label: "사용", value: "true" },
                    { label: "미사용", value: "false" },
                ],
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
