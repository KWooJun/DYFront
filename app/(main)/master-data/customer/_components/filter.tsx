"use client";

import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";
import { useCustomerPage } from "../customerPageContext";

export default function Filter() {
    const { facetedValues, onSearch } = useCustomerPage();

    const filterOptions = useMemo(() => [
        {
            id: "category",
            label: "구분",
            type: "select",
            filterType: "client",
            options: [
                { label: "전체", value: "" },
                { label: "매입처", value: "매입처" },
                { label: "매출처", value: "매출처" },
            ],
        },
        {
            id: "contractorName",
            label: "거래처명",
            type: "input",
            filterType: "client",
            placeholder: "거래처명 검색",
        },
        {
            id: "categoryBusiness",
            label: "업종",
            type: "input",
            filterType: "client",
            placeholder: "업종 검색",
        },
    ], [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}