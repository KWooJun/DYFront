"use client";

import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";
import { useProductionReportPage } from "../productionReportPageContext";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

export default function Filter() {
    const { facetedValues, onSearch } = useProductionReportPage();

    const { data: workTypeData } = useSWR<{ id: number; categoryName: string }[]>(
        "/api/production/production-report/common",
        fetcher.get,
    );

    const filterOptions = useMemo(() => [
        {
            id: "workStartDate",
            label: "시작일",
            type: "period",
            filterType: "client",
        },
        {
            id: "workEndDate",
            label: "종료일",
            type: "period",
            filterType: "client",
        },
        {
            id: "workType",
            label: "작업유형",
            type: "select",
            filterType: "client",
            options: [
                { label: "전체", value: "" },
                ...(workTypeData || []).map((w) => ({
                    label: w.categoryName,
                    value: w.categoryName,
                })),
            ],
        },
        {
            id: "productName",
            label: "품명",
            type: "input",
            filterType: "client",
            placeholder: "품명 검색",
        },
    ], [facetedValues, workTypeData]);

    return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}