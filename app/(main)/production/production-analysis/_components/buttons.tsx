"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { usePage } from "../context";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow, selectedMaterial } = usePage();

    const hasTable2Selected = !!selectedRow?.productionDate;

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/production/production-analysis/${selectedRow?.noteId}`);

            await mutate(`/api/production/production-analysis/${selectedRow?.id}`);
            setSelectedRow(null);
            showSuccess("비고가 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("비고 삭제 오류:", error);
            showError("비고 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
        <MyButton disabled={!hasTable2Selected}>
            <Link href={hasTable2Selected ? "/production/production-analysis/new" : "#"}>
                등록
            </Link>
        </MyButton>
        <Link href={hasTable2Selected ? `/production/production-analysis/edit/${selectedRow?.id}` : "#"}>
            <MyButton variant="success" disabled={!hasTable2Selected}>
                수정
            </MyButton>
        </Link>
        <MyButton
            variant="danger"
            disabled={!hasTable2Selected}
            onClick={() => handleDelete()}
        >
            삭제
        </MyButton>
    </span>
    );
}