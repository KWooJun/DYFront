"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { MachineFailureType } from "../types";
import { useRouter } from "next/navigation";
import {useMemo} from "react";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<MachineFailureType[]>(
        `/api/quality/defective-analysis`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues, startDate, endDate } = usePage();

    const filteredData = useMemo(() => {
        return (data || []).filter(item => {
            const { workSerialNumber, productName } = clientFilters as any;
            if (workSerialNumber && !item.workSerialNumber?.includes(workSerialNumber)) return false;
            if (productName && !item.productName?.includes(productName)) return false;
            if (startDate && item.analysisDate < startDate) return false;
            if (endDate && item.analysisDate > endDate) return false;
            return true;
        });
    }, [data, clientFilters, startDate, endDate]);

    const columns = [
        {
            accessorKey: "analysisDate",
            header: "발생일",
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
            accessorKey: "defectType",
            header: "불량유형",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.defectType || "-"}</span>
            ),
        },
        {
            accessorKey: "badPercent",
            header: "불량비율",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.badPercent || "-"} </span>
            ),
        },
        {
            accessorKey: "defectReason",
            header: "불량원인",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.defectReason || "-"} </span>
            ),
        },
        {
            accessorKey: "userName",
            header: "검사자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.userName || "-"} </span>
            ),
        },
        {
            accessorKey: "analysisNote",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.analysisNote || "-"} </span>
            ),
        },
        {
            accessorKey: "fileIds",
            header: "첨부파일PK",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.fileIds || "-"} </span>
            ),
            meta: { hidden: true }
        },
        {
            accessorKey: "fileNames",
            header: "첨부파일",
            cell: ({ row }: any) => {
                const rawNames = row.original.fileNames;
                const rawIds = row.original.fileIds;

                const fileNames = Array.isArray(rawNames) ? rawNames : rawNames ? [rawNames] : [];
                const fileIds = Array.isArray(rawIds) ? rawIds : rawIds ? [rawIds] : [];

                if (fileNames.length === 0) {
                    return <span className="flex justify-center text-gray-400">-</span>;
                }

                const handleDownload = async (fileId: number, fileName: string, e: React.MouseEvent) => {
                    e.stopPropagation();
                    try {
                        const response = await fetch(`/api/quality/defective-analysis-file/${fileId}`);
                        if (!response.ok) throw new Error("다운로드 실패");

                        // Content-Type 확인
                        console.log("Content-Type:", response.headers.get("content-type"));
                        console.log("Content-Length:", response.headers.get("content-length"));

                        const blob = await response.blob();

                        console.log("blob size:", blob.size); // 0이면 백엔드 문제
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = fileName;
                        document.body.appendChild(a);
                        a.click();
                        window.URL.revokeObjectURL(url);
                        document.body.removeChild(a);
                    } catch (error) {
                        console.error("파일 다운로드 오류:", error);
                    }
                };

                return (
                    <div className="flex justify-start gap-1 flex-wrap">
                        {fileNames.map((name: string, idx: number) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={(e) => handleDownload(fileIds[idx], name, e)}
                                className="text-sm text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                );
            },
        },
    ];

    const handleRowClick = (row: MachineFailureType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: MachineFailureType) => {
        if (row.id) {
            router.push(`/quality/defective-analysis/edit/${row.id}`);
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
            />
        </div>
    );
}