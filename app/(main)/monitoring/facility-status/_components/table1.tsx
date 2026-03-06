"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useFacilityStatusPage } from "../context";
import { KpiType } from "../types";

export default function Table() {
    const { data, error, isLoading } = useSWR<KpiType[]>(
        `/api/monitoring/facility-status`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        useFacilityStatusPage();
    const columns = [
        {
            accessorKey: "machineName",
            header: "설비명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.machineName || "-"}</span>
            ),
        },
        {
            accessorKey: "temperature",
            header: "온도",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.temperature || "-"}</span>
            ),
        },
        {
            accessorKey: "pressure",
            header: "압력",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.pressure || "-"}</span>
            ),
        },
        {
            accessorKey: "",
            header: "실시간 전력량(kW)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status || "-"}</span>
            ),
        },
        {
            accessorKey: "status",
            header: "상태",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.status || "-"}</span>
            ),
        },
        {
            accessorKey: "activityTime",
            header: "설비 가동 시간",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.activityTime || "-"} </span>
            ),
        },
        {
            accessorKey: "inactivityTime",
            header: "설비 비가동 시간",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inactivityTime || "-"}</span>
            ),
        },
        {
            accessorKey: "note",
            header: "설비 가동률",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.note || "-"}</span>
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
