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

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, selectedMachine } = usePage();

    const { data, error, isLoading } = useSWR<MachineInspectionType[]>(
        selectedMachine?.machineId
            ? `/api/facility/inspection-management/${selectedMachine.machineId}`
            : null,
        fetcher.get,
    );

    const columns = [
        {
            accessorKey: "inspectionAt",
            header: "점검일",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionAt || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionCategory",
            header: "점검항목",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionCategory || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionDetail",
            header: "점검내용",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionDetail || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionResult",
            header: "점검결과",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionResult || "-"}</span>
            ),
        },
        {
            accessorKey: "userName",
            header: "점검자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"}</span>
            ),
        },
        {
            accessorKey: "specialNote",
            header: "특이사항",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.specialNote || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: MachineInspectionType) => {
        setSelectedRow(row);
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