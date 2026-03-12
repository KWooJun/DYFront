"use client";

import { usePage } from "../context";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "period",
                label: "발생일",
                type: "period",
                filterType: "server",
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
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
