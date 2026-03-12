"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useProductionPlanPage } from "../productionPlanPageContext";
import { ProductionPlanType } from "../types";
import { useHeight } from "@/hooks/useHeight";

export default function PlanTable() {
    const { selectedPlan, setSelectedPlan, setSelectedDetail, clientFilters } = useProductionPlanPage();
    const { data, isLoading } = useSWR<ProductionPlanType[]>(
        "/api/production/production-plan",
        fetcher.get,
    );
    const { floor } = useHeight(300);

    const filteredData = (data || []).filter((item) => {
        const matchYear = !clientFilters.defYear || String(item.defYear) === clientFilters.defYear;
        const matchMonth = !clientFilters.defMonth || String(item.defMonth) === clientFilters.defMonth;
        const matchTitle = !clientFilters.planTitle || item.planTitle?.includes(clientFilters.planTitle);

        const { startDate, endDate } = clientFilters.period || {};
        const itemDate = item.createdAt?.split(" ")[0];
        const matchDate =
            (!startDate || !itemDate || itemDate >= startDate) &&
            (!endDate || !itemDate || itemDate <= endDate);

        return matchYear && matchMonth && matchTitle && matchDate;
    });

    const columns = [
        {
            accessorKey: "defYear",
            header: "연월",
            size: 70,
            cell: ({ row }: any) =>
                `${row.original.defYear}-${String(row.original.defMonth).padStart(2, "0")}`,
        },
        { accessorKey: "planTitle", header: "계획명", size: 150 },
        { accessorKey: "createUserName", header: "작성자", size: 80 },
        {
            accessorKey: "fileNames",
            header: "첨부파일",
            cell: ({ row }: any) => {
                const fileNames: string[] = row.original.fileNames
                    ? row.original.fileNames.toString().split(",")
                    : [];
                const fileIds: number[] = row.original.fileIds
                    ? row.original.fileIds.toString().split(",").map(Number)
                    : [];
                if (!fileNames.length) return "-";
                return (
                    <div className="flex flex-col gap-1">
                        {fileNames.map((name: string, idx: number) => (
                            <a
                            key={idx}
                            href={`/api/production/production-plan/file/download?id=${fileIds[idx]}`}
                            className="text-blue-500 hover:underline text-xs"
                            download
                            >
                        {name}
                            </a>
                            ))}
                    </div>
                );
            },
        },
    {
        accessorKey: "createdAt",
        header: "등록일",
        size: 80,
        cell: ({ getValue }: any) => getValue()?.split(" ")[0] ?? "-",
    },
    ];

return (
    <div className="relative">
        {isLoading && <Spinner />}
        <MainTable
            data={filteredData}
            onRowClick={(row: ProductionPlanType) => {
                setSelectedPlan(row);
                setSelectedDetail(null);
            }}
            selectedRowId={selectedPlan?.id}
            columns={columns}
            pageSize={floor}
        />
    </div>
);
}