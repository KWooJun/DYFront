"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { machineFailureSchema, MachineFailureType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<MachineFailureType[]>(
        `/api/facility/fault-history`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        usePage();
    const columns = [
        {
            accessorKey: "failureCategory",
            header: "구분",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureCategory || "-"}</span>
            ),
        },
        {
            accessorKey: "machineName",
            header: "설비명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.machineName || "-"}</span>
            ),
        },
        {
            accessorKey: "failureDetail",
            header: "고장 내용",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureDetail || "-"}</span>
            ),
        },
        {
            accessorKey: "failureStart",
            header: "시작일시",
            filterFn: (row: any, columnId: string, filterValue: string) => {
                if (!filterValue) return true;
                const rowDate = row.original.failureStart?.slice(0, 10);
                return rowDate >= filterValue;
            },
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureStart || "-"}</span>
            ),
        },
        {
            accessorKey: "failureEnd",
            header: "종료일시",
            filterFn: (row: any, columnId: string, filterValue: string) => {
                if (!filterValue) return true;
                const rowDate = row.original.failureEnd?.slice(0, 10);
                return rowDate <= filterValue;
            },
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.failureEnd || "-"}</span>
            ),
        },
        {
            accessorKey: "inactivityTime",
            header: "비가동시간",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inactivityTime || "-"} </span>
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
        }
    ];

    const handleRowClick = (row: MachineFailureType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: MachineFailureType) => {
        if (row.id) {
            router.push(`/delivery/work-inventory/edit/${row.id}`);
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