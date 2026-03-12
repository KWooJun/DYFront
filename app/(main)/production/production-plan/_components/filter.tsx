"use client";

import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";
import { useProductionPlanPage } from "../productionPlanPageContext";

export default function Filter() {
    const { facetedValues, onSearch } = useProductionPlanPage();

    const currentYear = new Date().getFullYear();
    const yearOptions = Array.from(
        { length: currentYear - 2020 + 1 },
        (_, i) => ({ label: `${2020 + i}년`, value: String(2020 + i) })
    );
    const monthOptions = Array.from(
        { length: 12 },
        (_, i) => ({ label: `${i + 1}월`, value: String(i + 1) })
    );

    const filterOptions = useMemo(() => [
        {
            id: "defYear",
            label: "연도",
            type: "select",
            filterType: "client",
            options: [{ label: "전체", value: "" }, ...yearOptions],
        },
        {
            id: "defMonth",
            label: "월",
            type: "select",
            filterType: "client",
            options: [{ label: "전체", value: "" }, ...monthOptions],
        },
        {
            id: "planTitle",
            label: "계획명",
            type: "input",
            filterType: "client",
            placeholder: "계획명 검색",
        },
        {
            id: "period",
            label: "등록일",
            type: "period",
            filterType: "client",
        },
    ], [facetedValues]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}