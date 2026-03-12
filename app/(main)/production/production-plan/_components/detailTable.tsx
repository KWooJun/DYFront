"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useProductionPlanPage } from "../productionPlanPageContext";
import { ProductionPlanDetailType } from "../types";
import { useHeight } from "@/hooks/useHeight";

export default function DetailTable() {
    const { selectedPlan, selectedDetail, setSelectedDetail } = useProductionPlanPage();
    const { data, isLoading } = useSWR<ProductionPlanDetailType[]>(
        selectedPlan ? `/api/production/production-plan/detail?productionPlanId=${selectedPlan.id}` : null,
        fetcher.get,
    );
    const { floor } = useHeight(300);

    const columns = [
        {
            accessorKey: "createdAt",
            header: "등록일자",
            cell: ({ getValue }: any) => getValue()?.split(" ")[0] ?? "-",
        },
        { accessorKey: "productName", header: "제품명" },
        { accessorKey: "materialsName", header: "원자재" },
        {
            accessorKey: "size",
            header: "규격",
            cell: ({ row }: any) =>
                `${row.original.width ?? 0} * ${row.original.depth ?? 0} * ${row.original.height ?? 0}`,
        },
        { accessorKey: "planAmount", header: "생산량" },
        { accessorKey: "productionUnit", header: "단위" },
        { accessorKey: "note", header: "비고" },
    ];

    if (!selectedPlan) return null;

    return (
        <div className="relative">
            {isLoading && <Spinner />}
            <MainTable
                data={data || []}
                onRowClick={(row: ProductionPlanDetailType) => setSelectedDetail(row)}
                selectedRowId={selectedDetail?.id}
                columns={columns}
                pageSize={floor}
            />
        </div>
    );
}