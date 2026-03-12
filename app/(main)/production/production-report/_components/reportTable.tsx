"use client";

import MainTable from "@/components/ui/mainTable";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { ProductionReportType } from "../types";
import { useProductionReportPage } from "../productionReportPageContext";
import { ColumnDef } from "@tanstack/react-table";
import Buttons from "./buttons";
import { useHeight } from "@/hooks/useHeight";
import {InOutType} from "@/app/(main)/pop/receiving-shipment/types";
import { useRouter } from "next/navigation";

export default function ReportTable() {
    const router = useRouter();
    const { floor } = useHeight(300);
    const { selectedReport, setSelectedReport, clientFilters } = useProductionReportPage();

    const { data } = useSWR<ProductionReportType[]>(
        "/api/production/production-report",
        fetcher.get,
    );

    const filteredData = (data ?? []).filter((item) => {
        const { startDate: startFrom, endDate: startTo } = clientFilters.workStartDate || {};
        const { startDate: endFrom, endDate: endTo } = clientFilters.workEndDate || {};

        const itemStart = item.workStartDate?.slice(0, 10);
        const itemEnd = item.workEndDate?.slice(0, 10);

        const matchStartDate =
            (!startFrom || !itemStart || itemStart >= startFrom) &&
            (!startTo || !itemStart || itemStart <= startTo);

        const matchEndDate =
            (!endFrom || !itemEnd || itemEnd >= endFrom) &&
            (!endTo || !itemEnd || itemEnd <= endTo);

        const matchWorkType = !clientFilters.workType || item.workType === clientFilters.workType;
        const matchProductName = !clientFilters.productName || item.productName?.includes(clientFilters.productName);

        return matchStartDate && matchEndDate && matchWorkType && matchProductName;
    });

    const columns: ColumnDef<ProductionReportType>[] = [
        { accessorKey: "workSerialNumber", header: "작업번호", size: 130 },
        { accessorKey: "productName", header: "품명", size: 120,
            cell: ({ getValue }) => getValue() ?? "-" },
        { accessorKey: "width", header: "규격", size: 100,
            cell: ({ row }) => `${row.original.width}*${row.original.depth}*${row.original.height}` },
        { accessorKey: "contractorName", header: "거래처", size: 100 },
        { accessorKey: "workType", header: "작업유형", size: 80,
            cell: ({ getValue }) => getValue() ?? "-" },
        { accessorKey: "lotNumber", header: "LOT번호", size: 100,
            cell: ({ getValue }) => getValue() ?? "-" },
        { accessorKey: "productionAmount", header: "투입량", size: 80 },
        { accessorKey: "productionUnit", header: "투입량 단위", size: 70 },
        { accessorKey: "planAmount", header: "계획 생산량", size: 80 },
        { accessorKey: "useAmount", header: "실제 생산량", size: 80 },
        { accessorKey: "useUnit", header: "실제 생산량 단위", size: 70 },
        { accessorKey: "unitAmount", header: "단가", size: 80 },
        { accessorKey: "productionStatus", header: "상태", size: 70,
            cell: ({ getValue }) => {
                const v = getValue() as string | null;
                if (!v) return "-";
                const isComplete = v === "완료";
                return (
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${isComplete ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                        {v}
                    </span>
                );
            }},
        { accessorKey: "userName", header: "작업자", size: 80 },
        { accessorKey: "workStartDate", header: "시작일시", size: 120,
            cell: ({ getValue }) => {
                const v = getValue() as string | null;
                if (!v) return "-";
                return v.slice(0, 16);
            }},
        { accessorKey: "workEndDate", header: "종료일시", size: 120,
            cell: ({ getValue }) => {
                const v = getValue() as string | null;
                if (!v) return "-";
                return v.slice(0, 16);
            }},
        { accessorKey: "note", header: "비고", size: 100,
            cell: ({ getValue }) => getValue() ?? "-" },
        {
            accessorKey: "fileNames",
            header: "첨부파일",
            size: 150,
            cell: ({ row }) => {
                const fileNames: string[] = row.original.fileNames
                    ? row.original.fileNames.toString().split(",")
                    : [];
                const fileIds: string[] = row.original.fileIds
                    ? row.original.fileIds.toString().split(",")
                    : [];
                if (!fileNames.length || !fileNames[0]) return "-";
                return (
                    <div className="flex flex-col gap-1">
                        {fileNames.map((name, idx) => (
                            <a
                            key={idx}
                            href={`/api/production/production-report/file/download?id=${fileIds[idx]}`}
                            className="text-blue-500 hover:underline text-xs"
                            download
                            onClick={(e) => e.stopPropagation()}
                            >
                            {name}
                            </a>
                            ))}
                    </div>
                );
            }
        },
    ];

    const handleRowDoubleClick = (row: InOutType) => {
        if (row.id) {
            router.push(`/production/production-report/edit/${row.id}`);
        }
    };

return (
    <div className="flex flex-col h-full">
        <Buttons />
        <MainTable
            data={filteredData}
            columns={columns}
            fitDataRows
            selectedRowId={selectedReport?.id}
            onRowDoubleClick={handleRowDoubleClick}
            onRowClick={(row: ProductionReportType) => {
                setSelectedReport(row);
            }}
        />
    </div>
);
}