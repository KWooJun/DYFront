"use client";

import { usePage } from "../context";
import {useMemo} from "react";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
    const { facetedValues, onSearch } = usePage();
    const filterOptions = useMemo(() => {
        return [
            {
                id: "failureCategory",
                label: "구분",
                type: "select",
                filterType: "client",
                options: [
                    { label: "비가동", value: "비가동" },
                    { label: "이상상태", value: "이상상태" },
                ],
            },
            {
                id: "machineName",
                label: "설비명",
                type: "input",
                filterType: "client",
            },
            {
                id: "failureDetail",
                label: "고장내용",
                type: "input",
                filterType: "client",
            },
            {
                id: "failureStart",
                label: "고장 시작일",
                type: "date",
                filterType: "client",
            },
            {
                id: "failureEnd",
                label: "고장 종료일",
                type: "date",
                filterType: "client",
            },
        ];
    }, [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
