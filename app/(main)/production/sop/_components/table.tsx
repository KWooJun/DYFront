"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { usePage } from "../context";
import { SopType } from "../types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { data, error, isLoading } = useSWR<SopType[]>(
        `/api/production/sop`,
        fetcher.get,
    );
    const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
        usePage();
    const columns = [
        {
            accessorKey: "sopCode",
            header: "SOP코드",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.sopCode || "-"}</span>
            ),
        },
        {
            accessorKey: "sopName",
            header: "SOP명",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.sopName || "-"}</span>
            ),
        },
        {
            accessorKey: "version",
            header: "버전",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.version || "-"}</span>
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
                        const response = await fetch(`/api/production/sop-file/${fileId}`);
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
        {
            accessorKey: "isUsed",
            header: "사용여부",
            cell: ({ row }: any) => (
                <span className="flex justify-center">
                    {row.original.isUsed === true || row.original.isUsed === "true" ? "사용"
                        : row.original.isUsed === false || row.original.isUsed === "false" ? "미사용"
                            : "-"}
                </span>
            ),
        },
        {
            accessorKey: "createdAt",
            header: "등록일자",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.createdAt || "-"} </span>
            ),
        },
        {
            accessorKey: "note",
            header: "비고",
            cell: ({ row }: any) => (
                <span className="flex justify-center">{row.original.note || "-"}</span>
            ),
        },
    ];

    const handleRowClick = (row: SopType) => {
        setSelectedRow(row);
    };

    const handleRowDoubleClick = (row: SopType) => {
        if (row.id) {
            router.push(`/production/sop/edit/${row.id}`);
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