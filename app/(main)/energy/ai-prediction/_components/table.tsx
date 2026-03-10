"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { MachineFailureType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<MachineFailureType[]>(
        `/api/facility/facility-registration`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        usePage();
    const columns = [
        {
            accessorKey: "machineName",
            header: "날짜",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.machineName || "-"}</span>
            ),
        },
        {
            accessorKey: "spec",
            header: "설비명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.spec || "-"}</span>
            ),
        },
        {
            accessorKey: "processName",
            header: "AI 예측 전력사용량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.processName || "-"}</span>
            ),
        },
        {
            accessorKey: "purchaseYear",
            header: "실제 전력사용량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.purchaseYear || "-"}</span>
            ),
        },
        {
            accessorKey: "amount",
            header: "전일대비",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.amount || "-"}</span>
            ),
        },
        {
            accessorKey: "unit",
            header: "R²",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.unit || "-"} </span>
            ),
        },
        {
            accessorKey: "note",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.note || "-"} </span>
            ),
        },
    ];

    const handleRowClick = (row: MachineFailureType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: MachineFailureType) => {
        if (row.id) {
            router.push(`/facility/facility-registration/edit/${row.id}`);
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
            />
        </div>
    );
}