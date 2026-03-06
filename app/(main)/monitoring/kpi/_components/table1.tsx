"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useKpiPage } from "../context";
import { KpiType } from "../types";

export default function Table() {
    const { data, error, isLoading } = useSWR<KpiType[]>(
        `/api/monitoring/kpi`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useKpiPage();
    const columns = [
        {
            accessorKey: "분야",
            header: "분야",
            cell: ({ row }: any) => (
                <span className="flex justify-center">Q</span>
            ),
        },
        {
            accessorKey: "핵심성과지표(KPI)",
            header: "핵심성과지표(KPI)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">공정 불량률 감소</span>
            ),
        },
        {
            accessorKey: "단위",
            header: "단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">%</span>
            ),
        },
        {
            accessorKey: "기존(구축 전)",
            header: "기존(구축 전)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">5.0</span>
            ),
        },
        {
            accessorKey: "목표(구축 후)",
            header: "목표(구축 후)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">3.0</span>
            ),
        },
        {
            accessorKey: "defectRate",
            header: "현재(구축 후 실적)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.defectRate || "-"} </span>
            ),
        },
        {
            accessorKey: "가중치",
            header: "가중치",
            cell: ({ row }: any) => (
                <span className="flex justify-center">1</span>
            ),
        },
        {
            accessorKey: "비고",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">플라스틱 사출공정</span>
            ),
        },
    ];
    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={1}
            />
        </div>
    );
}
