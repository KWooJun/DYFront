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
                label: "구입년도",
                type: "input",
                filterType: "client",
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
