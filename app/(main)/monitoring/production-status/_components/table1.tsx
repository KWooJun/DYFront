"use client";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { useProductionStatusPage } from "../context";
import { ProductionStatusType } from "../types";
import { useMemo } from "react";

const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

export default function Table() {
    const { data, isLoading } = useSWR<ProductionStatusType[]>(
        `/api/monitoring/production-status`,
        fetcher.get,
    );
    const { clientFilters, setFacetedValues } = useProductionStatusPage();

    const filteredData = useMemo(() => {
        if (!data) return [];
        if (!clientFilters?.planYear) return data;
        const result = data.filter((d) => {
            return d.month?.startsWith(clientFilters.planYear);
        });
        return result;
    }, [data, clientFilters]);

    const getByMonth = (field: keyof ProductionStatusType, source: ProductionStatusType[]) => {
        return MONTHS.map((_, i) => {
            const monthStr = String(i + 1).padStart(2, "0");
            const found = source?.find((d) => d.month?.endsWith(`-${monthStr}`));
            return found ? found[field] : "-";
        });
    };

    const planAmounts = getByMonth("totalPlanAmount", filteredData);
    const productionAmounts = getByMonth("totalProductionAmount", filteredData);
    const achievementRates = getByMonth("achievementRate", filteredData);

    const totalPlan = filteredData.reduce((sum, d) => sum + (d.totalPlanAmount ?? 0), 0);
    const totalProduction = filteredData.reduce((sum, d) => sum + (d.totalProductionAmount ?? 0), 0);
    const totalRate = totalPlan > 0 ? Math.round((totalProduction / totalPlan) * 100) : 0;

    const thClass = "border border-gray-300 px-2 py-2 text-center text-sm font-semibold bg-gray-100 whitespace-nowrap";
    const tdClass = "border border-gray-300 px-2 py-2 text-center text-sm";
    const rowLabelClass = "border border-gray-300 px-3 py-2 text-center text-sm font-semibold bg-gray-50 whitespace-nowrap";

    return (
        <div className="relative flex-1 overflow-x-auto">
            {isLoading && <Spinner />}
            <table className="w-full border-collapse border border-gray-300 text-sm">
                <thead>
                <tr>
                    <th className={thClass}>월</th>
                    {MONTHS.map((m) => (
                        <th key={m} className={thClass}>{m}</th>
                    ))}
                    <th className={`${thClass} bg-gray-200`}>합계</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td className={rowLabelClass}>목표생산량</td>
                    {planAmounts.map((v, i) => (
                        <td key={i} className={tdClass}>
                            {typeof v === "number" ? v.toLocaleString() : v}
                        </td>
                    ))}
                    <td className={`${tdClass} font-bold`}>{totalPlan.toLocaleString()}</td>
                </tr>
                <tr>
                    <td className={rowLabelClass}>실생산량</td>
                    {productionAmounts.map((v, i) => (
                        <td key={i} className={tdClass}>
                            {typeof v === "number" ? v.toLocaleString() : v}
                        </td>
                    ))}
                    <td className={`${tdClass} font-bold`}>{totalProduction.toLocaleString()}</td>
                </tr>
                <tr>
                    <td className={rowLabelClass}>달성률</td>
                    {achievementRates.map((v, i) => (
                        <td key={i} className={tdClass}>
                            {v !== "-" ? `${v}%` : "-"}
                        </td>
                    ))}
                    <td className={`${tdClass} font-bold`}>{totalRate}%</td>
                </tr>
                </tbody>
            </table>
        </div>
    );
}