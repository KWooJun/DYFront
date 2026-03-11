"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { AdjustmentType } from "../types";
import { useRouter } from "next/navigation";

export default function Table2() {
    const router = useRouter();

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, selectedMaterial } = usePage();

    const { data, error, isLoading } = useSWR<AdjustmentType[]>(
        selectedMaterial?.stockItemId
            ? `/api/material/adjustment/${selectedMaterial.stockItemId}`
            : null,
        fetcher.get,
    );

    const columns = [
        {
            accessorKey: "createdAt",
            header: "조정일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.createdAt || "-"}</span>
            ),
        },
        {
            accessorKey: "beforeAmount",
            header: "현재수량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.beforeAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "changeAmount",
            header: "실재고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.changeAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "changeReason",
            header: "조정사유",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.changeReason || "-"}</span>
            ),
        },
        {
            accessorKey: "userName",
            header: "작성자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"}</span>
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

    const handleRowClick = (row: AdjustmentType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: AdjustmentType) => {
        if (row.id) {
            router.push(`/material/adjustment/edit/${row.id}`);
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