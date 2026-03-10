"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { DefectiveType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<DefectiveType[]>(
        `/api/pop/defective-non-operational`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        usePage();
    const columns = [
        {
            accessorKey: "machineName",
            header: "설비명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.machineName || "-"}</span>
            ),
        },
        {
            accessorKey: "failureDetail",
            header: "비가동사유",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureDetail || "-"}</span>
            ),
        },
        {
            accessorKey: "failureStart",
            header: "시작일시",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureStart || "-"}</span>
            ),
        },
        {
            accessorKey: "failureEnd",
            header: "종료일시",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureEnd || "-"}</span>
            ),
        },
        {
            accessorKey: "inactivityTime",
            header: "비가동시간",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inactivityTime || "-"}</span>
            ),
        },
        {
            accessorKey: "failureSolution",
            header: "조치사항",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureSolution || "-"} </span>
            ),
        },
        {
            accessorKey: "userName",
            header: "작성자",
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

    const handleRowClick = (row: DefectiveType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: DefectiveType) => {
        if (row.id) {
            router.push(`/pop/defective-non-operational/edit/${row.id}`);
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