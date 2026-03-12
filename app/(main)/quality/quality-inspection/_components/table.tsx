"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { MachineInspectionType } from "../types";
import { useRouter } from "next/navigation";
import {useMemo} from "react";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<MachineInspectionType[]>(
        `/api/quality/quality-inspection`,
        fetcher.get,
    );

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, setSelectedMachine, startDate, endDate } = usePage();

    const filteredData = useMemo(() => {
        return (data || []).filter(item => {
            const { workSerialNumber, productName, analysisResults } = clientFilters as any;
            if (workSerialNumber && !item.workSerialNumber?.includes(workSerialNumber)) return false;
            if (productName && !item.productName?.includes(productName)) return false;
            if (analysisResults && item.analysisResults !== analysisResults) return false;
            if (startDate && item.analysisDate < startDate) return false;
            if (endDate && item.analysisDate > endDate) return false;
            return true;
        });
    }, [data, clientFilters, startDate, endDate]);

    const columns = [
        {
            accessorKey: "testSerialNumber",
            header: "분석번호",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.testSerialNumber || "-"}</span>
            ),
        },
        {
            accessorKey: "analysisDate",
            header: "분석일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.analysisDate || "-"}</span>
            ),
        },
        {
            accessorKey: "workSerialNumber",
            header: "작업번호",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workSerialNumber || "-"}</span>
            ),
        },
        {
            accessorKey: "productName",
            header: "품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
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
            accessorKey: "productionUnit",
            header: "단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productionUnit || "-"}</span>
            ),
        },
        {
            accessorKey: "userName",
            header: "검사자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionTemperature",
            header: "온도",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionTemperature || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionPressure",
            header: "압력",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionPressure || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionWeight",
            header: "무게",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionWeight || "-"}</span>
            ),
        },
        {
            accessorKey: "inspectionVisual",
            header: "육안검사",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.inspectionVisual || "-"}</span>
            ),
        },
        {
            accessorKey: "analysisResults",
            header: "분석결과",
            filterFn: (row: any, columnId: string, filterValue: string) => {
                if (!filterValue) return true;
                return row.original.analysisResults === filterValue;
            },
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.analysisResults || "-"}</span>
            ),
        },
        {
            accessorKey: "analysisNote",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.analysisNote || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: MachineInspectionType) => {
        setSelectedRow(row);
        setSelectedMachine(row);
    };

    const handleRowDoubleClick = (row: MachineInspectionType) => {
        if (row.id) {
            router.push(`/quality/quality-inspection/edit/${row.id}`);
        }
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                columns={columns}
                data={filteredData}
                onRowClick={handleRowClick}
                onRowDoubleClick={handleRowDoubleClick}
                selectedRowId={selectedRow?.id}
                filters={clientFilters}
                onFacetedValues={setFacetedValues}
                fitDataRows
                pageSize={25}
            />
        </div>
    );
}