"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useMaterialStatusPage } from "../context";
import { KpiType } from "../types";

export default function Table() {
    const { data, error, isLoading } = useSWR<KpiType[]>(
        `/api/monitoring/material-status`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useMaterialStatusPage();
    const columns = [
        {
            accessorKey: "stockCategory",
            header: "자재구분",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.stockCategory || "-"}</span>
            ),
        },
        {
            accessorKey: "itemName",
            header: "품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.itemName || "-"}</span>
            ),
        },
        {
            accessorKey: "spec",
            header: "규격",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.spec || "-"}</span>
            ),
        },
        {
            accessorKey: "stockUnit",
            header: "규격단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.stockUnit || "-"}</span>
            ),
        },
        {
            accessorKey: "stockAmount",
            header: "수량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.stockAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "userName",
            header: "담당자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"} </span>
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
    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={25}
            />
        </div>
    );
}
