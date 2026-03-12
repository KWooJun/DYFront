"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { InOutType } from "../types";
import { useRouter } from "next/navigation";
import {useMemo} from "react";

export default function Table() {
    const router = useRouter();

    const { data, error, isLoading } = useSWR<InOutType[]>(
        `/api/material/stock-management`,
        fetcher.get,
    );

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, startDate, endDate } = usePage();

    const filteredData = useMemo(() => {
        return (data || []).filter(item => {
            const { stockInOut, stockCategory, itemName } = clientFilters as any;
            if (stockInOut && item.stockInOut !== stockInOut) return false;
            if (stockCategory && item.stockCategory !== stockCategory) return false;
            if (itemName && !item.itemName?.includes(itemName)) return false;
            if (startDate && item.inoutDate < startDate) return false;
            if (endDate && item.inoutDate > endDate) return false;
            return true;
        });
    }, [data, clientFilters, startDate, endDate]);

    const columns = [
        {
            accessorKey: "stockInOut",
            header: "입/출고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.stockInOut || "-"}</span>
            ),
        },
        {
            accessorKey: "inoutDate",
            header: "입/출고일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inoutDate || "-"}</span>
            ),
        },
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
            accessorKey: "quantity",
            header: "수량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.quantity || "-"}</span>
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
                <span className="flex justify-center">{row.original.note || "-"} </span>
            ),
        },
    ];

    const handleRowClick = (row: InOutType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: InOutType) => {
        if (row.id) {
            router.push(`/material/receipt-issue/edit/${row.id}`);
        }
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={filteredData}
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