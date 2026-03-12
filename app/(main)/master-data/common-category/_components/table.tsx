"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useCommonCategoryPage } from "../commonCategoryPageContext";
import { CommonCategoryType } from "../types";
import { useHeight } from "@/hooks/useHeight";
import {InOutType} from "@/app/(main)/pop/receiving-shipment/types";
import { useRouter } from "next/navigation";

export default function Table() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = useCommonCategoryPage();
    const { data, isLoading } = useSWR<CommonCategoryType[]>(
        "/api/master-data/common-category",
        fetcher.get,
    );
    const { floor } = useHeight(110);

    const parents = (data || []).filter((item) => item.parentId === null);

    // 선택된 대분류의 소분류만 필터링
    const selectedParentId = selectedRow?.parentId ?? selectedRow?.id;
    const childRows = (data || [])
        .filter((item) => item.parentId !== null && item.parentId === selectedParentId)
        .map((item) => ({
            ...item,
            parentName: parents.find((p) => p.id === item.parentId)?.categoryName ?? "-",
        }));

    const columns = [
        { accessorKey: "parentName", header: "공통그룹" },
        { accessorKey: "categoryName", header: "카테고리명" },
        {
            accessorKey: "isUsed",
            header: "사용여부",
            cell: ({ getValue }: any) => (getValue() === 0 ? "사용" : "미사용"),
        },
        { accessorKey: "createdAt", header: "등록일시" },
    ];

    // 선택된 행이 없으면 테이블 숨김
    if (!selectedRow) return null;

    const handleRowDoubleClick = (row: InOutType) => {
        if (row.id) {
            router.push(`/master-data/common-category/edit/${row.id}`);
        }
    };

    return (
        <div className="relative flex-1">
            {isLoading && <Spinner />}
            <MainTable
                data={childRows}
                onRowClick={(row: CommonCategoryType) => setSelectedRow(row)}
                selectedRowId={selectedRow?.id}
                onRowDoubleClick={handleRowDoubleClick}
                columns={columns}
                fitDataRows
            />
        </div>
    );
}