"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { AnalysisType } from "../types";
import { useRouter } from "next/navigation";

export default function Table2() {
    const router = useRouter();

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, selectedMaterial } = usePage();

    const { data, error, isLoading } = useSWR<AnalysisType[]>(
        selectedMaterial?.id
            ? `/api/production/production-analysis/${selectedMaterial.id}`
            : null,
        fetcher.get,
    );

    const columns = [
        {
            accessorKey: "productionDate",
            header: "생산일시",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productionDate || "-"}</span>
            ),
        },
        {
            accessorKey: "productionAmount",
            header: "생산량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productionAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "productionUnit",
            header: "단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productionUnit || "-"}</span>
            ),
        },
        {
            accessorKey: "achievementRate",
            header: "달성률",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.achievementRate || "-"}</span>
            ),
        },
        {
            accessorKey: "cumulativeProduction",
            header: "누계생산량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.cumulativeProduction || "-"}</span>
            ),
        },
        {
            accessorKey: "cumulativeAchievementRate",
            header: "누계달성률",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.cumulativeAchievementRate || "-"}</span>
            ),
        },
        {
            accessorKey: "note",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.note || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: AnalysisType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: AnalysisType) => {
        if (row.id) {
            router.push(`/production/production-analysis/edit/${row.id}`);
        }
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                onRowClick={handleRowClick}
                onRowDoubleClick={handleRowDoubleClick}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={25}
                fitDataRows
            />
        </div>
    );
}