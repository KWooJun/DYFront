"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { AnalysisType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<AnalysisType[]>(
        `/api/production/production-analysis`,
        fetcher.get,
    );

    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, setSelectedMaterial  } =
        usePage();

    const columns = [
        {
            accessorKey: "defYearMonth",
            header: "기준년월",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.defYearMonth || "-"}</span>
            ),
        },
        {
            accessorKey: "defYear",
            header: "기준년",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.defYear || "-"}</span>
            ),
            meta: { hidden: true },
        },
        {
            accessorKey: "defMonth",
            header: "기준월",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.defMonth || "-"}</span>
            ),
            meta: { hidden: true },
        },
        {
            accessorKey: "productName",
            header: "품명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.productName || "-"}</span>
            ),
        },
        {
            accessorKey: "planAmount",
            header: "월목표",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.planAmount || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: AnalysisType) => {
        setSelectedRow(row);
        setSelectedMaterial(row);
    };

    const handleRowDoubleClick = (row: AnalysisType) => {
        if (row.id) {
            router.push(`/production/production-analysis/edit/${row.id}`);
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