"use client";

import { usePage } from "../context";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "machineName",
                label: "설비명",
                type: "input",
                filterType: "client",
            },
            {
                id: "processName",
                label: "공정명",
                type: "input",
                filterType: "client",
            },
            {
                id: "purchaseYear",
                label: "구입연도",
                type: "select",
                filterType: "client",
                options: Array.from(
                    { length: new Date().getFullYear() - 2020 + 1 },
                    (_, i) => ({ label: `${2020 + i}년`, value: String(2020 + i) })
                ),
            },
            {
                id: "installLocation",
                label: "설치위치",
                type: "input",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
