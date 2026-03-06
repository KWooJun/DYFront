"use client";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useProductionStatusPage } from "../context";
import { ProductionStatusType } from "../types";
import { useMemo } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

export default function Graph() {
    const { data } = useSWR<ProductionStatusType[]>(
        `/api/monitoring/production-status`,
        fetcher.get,
    );
    const { clientFilters } = useProductionStatusPage();

    const filteredData = useMemo(() => {
        if (!data) return [];
        if (!clientFilters?.planYear) return data;
        return data.filter((d) => d.month?.startsWith(clientFilters.planYear));
    }, [data, clientFilters]);

    const chartData = MONTHS.map((month, i) => {
        const monthStr = String(i + 1).padStart(2, "0");
        const found = filteredData.find((d) => d.month?.endsWith(`-${monthStr}`));
        return {
            month,
            목표량: found?.totalPlanAmount ?? null,
            생산량: found?.totalProductionAmount ?? null,
        };
    });

    return (
        <div className="bg-white p-4 rounded-lg border border-gray-200">
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="" vertical={false} stroke="#e5e7eb" />
                    <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6b7280" }}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#6b7280" }}
                        domain={["auto", "auto"]}
                    />
                    <Tooltip />
                    <Legend
                        verticalAlign="top"
                        align="center"
                        iconType="circle"
                        wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }}
                    />
                    <Line
                        type="linear"
                        dataKey="목표량"
                        stroke="#ef4444"
                        strokeWidth={2}
                        dot={{ fill: "#ef4444", r: 3 }}
                        activeDot={{ r: 5 }}
                        connectNulls
                    />
                    <Line
                        type="linear"
                        dataKey="생산량"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: "#3b82f6", r: 3 }}
                        activeDot={{ r: 5 }}
                        connectNulls
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}