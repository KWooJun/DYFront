"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { QualityAnalysisType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, selectedMachine } = usePage();

    const { data, error, isLoading } = useSWR<QualityAnalysisType[]>(
        selectedMachine?.id
            ? `/api/quality/quality-history/${selectedMachine.id}`
            : null,
        fetcher.get,
    );

    const columns = [
        {
            accessorKey: "analysisDate",
            header: "분석일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.analysisDate || "-"}</span>
            ),
        },
        {
            accessorKey: "testSerialNumber",
            header: "분석번호",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.testSerialNumber || "-"}</span>
            ),
        },
        {
            accessorKey: "userName",
            header: "검사자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionTemperature",
            header: "온도",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionTemperature || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionPressure",
            header: "압력",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionPressure || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionWeight",
            header: "무게",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionWeight || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionVisual",
            header: "육안검사",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionVisual || "-"}</span>
            ),
        },
        {
            accessorKey: "analysisResults",
            header: "결과",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.analysisResults || "-"}</span>
            ),
        },
        {
            accessorKey: "analysisNote",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.analysisNote || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: QualityAnalysisType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: QualityAnalysisType) => {
        if (row.id) {
            router.push(`/quality/quality-history/edit/${row.id}`);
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
                fitDataRows
                pageSize={25}
            />
        </div>
    );
}