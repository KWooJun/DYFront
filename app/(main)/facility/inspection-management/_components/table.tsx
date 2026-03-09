"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { machineInspectionSchema, MachineInspectionType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<MachineInspectionType[]>(
        `/api/facility/inspection-management`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, setSelectedMachine } = usePage();

    const columns = [
        {
            accessorKey: "machineName",
            header: "설비명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.machineName || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: MachineInspectionType) => {
        setSelectedRow(row);
        setSelectedMachine(row);
    };

    const handleRowDoubleClick = (row: MachineInspectionType) => {
        if (row.id) {
            router.push(`/facility/inspection-management/edit/${row.id}`);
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