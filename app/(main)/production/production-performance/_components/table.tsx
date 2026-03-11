"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { PerformanceType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<PerformanceType[]>(
        `/api/production/production-performance`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        usePage();
    const columns = [
        {
            accessorKey: "workEndDate",
            header: "생산완료일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.workEndDate || "-"}</span>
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
            filterFn: "includesString",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "spec",
            header: "규격(mm)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.spec || "-"} </span>
            ),
        },
        {
            accessorKey: "contractorName",
            header: "고객사",
            filterFn: "includesString",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.contractorName || "-"} </span>
            ),
        },
        {
            accessorKey: "lotNumber",
            header: "타사 LOT NO",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.lotNumber || "-"} </span>
            ),
        },
        {
            accessorKey: "useAmount",
            header: "투입량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.useAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "useUnit",
            header: "투입단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.useUnit || "-"}</span>
            ),
        },
        {
            accessorKey: "productionAmount",
            header: "생산량",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productionAmount || "-"}</span>
            ),
        },
        {
            accessorKey: "productionUnit",
            header: "생산단위",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productionUnit || "-"}</span>
            ),
        },
        {
            accessorKey: "unitAmount",
            header: "단가 (원)",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.unitAmount || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: PerformanceType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: PerformanceType) => {
        if (row.id) {
            router.push(`/production/production-performance/edit/${row.id}`);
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