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
            header: "CNC",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.spec || "-"}</span>
            ),
        },
        {
            accessorKey: "processName",
            header: "사출기",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.processName || "-"}</span>
            ),
        },
        {
            accessorKey: "purchaseYear",
            header: "송풍기",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.purchaseYear || "-"}</span>
            ),
        },
        {
            accessorKey: "amount",
            header: "총 전력 사용량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.amount || "-"}</span>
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