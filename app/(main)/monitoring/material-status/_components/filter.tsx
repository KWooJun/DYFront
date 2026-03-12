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
                label: "자재구분",
                type: "select",
                filterType: "client",
                options: [
                    { label: "원자재", value: "원자재" },
                    { label: "부자재", value: "부자재" },
                    { label: "기타자재", value: "기타자재" },
                    { label: "완제품", value: "완제품" },
                ],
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
