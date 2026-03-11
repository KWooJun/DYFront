"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { InOutType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();

    const { data, error, isLoading } = useSWR<InOutType[]>(
        `/api/material/payment-management`,
        fetcher.get,
    );

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        usePage();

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
            accessorKey: "unit",
            header: "규격단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.unit || "-"}</span>
            ),
        },
        {
            accessorKey: "stockAmount",
            header: "현재수량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.stockAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "stockUnit",
            header: "수량단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.stockUnit || "-"} </span>
            ),
        },
        {
            accessorKey: "unitAmount",
            header: "단가",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.unitAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "minimumAmount",
            header: "최소 재고 수량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.minimumAmount || "-"}</span>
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

    const handleRowClick = (row: InOutType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: InOutType) => {
        if (row.id) {
            router.push(`/material/payment-management/edit/${row.id}`);
        }
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={data || []}
                onRowClick={handleRowClick}
                // onRowDoubleClick={handleRowDoubleClick}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                pageSize={25}
            />
        </div>
    );
}