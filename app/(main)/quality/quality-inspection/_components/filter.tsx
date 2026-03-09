"use client";

import { usePage } from "../context";
import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "analysisDate",
                label: "분석일자",
                type: "date",
                filterType: "client",
            },
            {
                id: "workSerialNumber",
                label: "작업번호",
                type: "input",
                filterType: "client",
            },
            {
                id: "productName",
                label: "품명",
                type: "input",
                filterType: "client",
            },
            {
                id: "analysisResults",
                label: "분석결과",
                type: "select",
                filterType: "client",
                options: [
                    { value: "합격", label: "합격" },
                    { value: "불합격", label: "불합격" },
                ],
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}