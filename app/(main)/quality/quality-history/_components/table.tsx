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
    const { data, error, isLoading } = useSWR<QualityAnalysisType[]>(
        `/api/quality/quality-history`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, setSelectedMachine } = usePage();

    const columns = [
        {
            accessorKey: "workSerialNumber",
            header: "작업번호",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workSerialNumber || "-"}</span>
            ),
        },
        {
            accessorKey: "productName",
            header: "품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "spec",
            header: "규격",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.spec || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: QualityAnalysisType) => {
        setSelectedRow(row);
        setSelectedMachine(row);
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