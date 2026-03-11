"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { usePage } from "../context";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";
import useSWR from "swr";
import { AdjustmentType } from "../types";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow, selectedMaterial } = usePage();
    const isTable2RowSelected = !!selectedRow?.createdAt;
    const isTable1RowSelected = !!selectedMaterial?.stockItemId && !isTable2RowSelected;
    // table2 데이터 가져와서 최신 row id 확인
    const { data: adjustmentData } = useSWR<AdjustmentType[]>(
        selectedMaterial?.stockItemId
            ? `/api/material/adjustment/${selectedMaterial.stockItemId}`
            : null,
        fetcher.get,
    );

    const latestRow = adjustmentData?.reduce((a, b) => {
        if (!a.createdAt) return b;
        if (!b.createdAt) return a;
        return a.createdAt > b.createdAt ? a : b;
    }, {} as AdjustmentType);

    const isLatestSelected = !!selectedRow?.id && selectedRow?.id === latestRow?.id;

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/material/adjustment/${selectedRow?.id}`);

            await mutate(`/api/material/adjustment/${selectedMaterial?.stockItemId}`);
            await mutate(`/api/material/adjustment`);
            setSelectedRow(null);
            showSuccess("조정이력이 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("조정이력 삭제 오류:", error);
            showError("조정이력 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <MyButton disabled={!selectedMaterial?.stockItemId || isTable2RowSelected}>
                <Link href={selectedMaterial?.stockItemId && !isTable2RowSelected ? "/material/adjustment/new" : "#"}>
                    등록
                </Link>
            </MyButton>
            <Link href={`/material/adjustment/edit/${selectedRow?.id || ""}`}>
                <MyButton variant="success" disabled={!isLatestSelected}>
                    수정
                </MyButton>
            </Link>
            <MyButton
                variant="danger"
                disabled={!isLatestSelected}
                onClick={() => handleDelete()}
            >
                삭제
            </MyButton>
        </span>
    );
}