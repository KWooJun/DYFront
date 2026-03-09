"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useCustomerPage } from "../customerPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow } = useCustomerPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm("삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/master-data/customer?id=${selectedRow?.id}`);
            await mutate("/api/master-data/customer");
            setSelectedRow(null);
            showSuccess("거래처가 삭제되었습니다."); // 추가
        } catch (error) {
            console.error("거래처 삭제 오류:", error);
            showError("거래처 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/master-data/customer/new">
                <MyButton>등록</MyButton>
            </Link>
            <Link href={`/master-data/customer/edit/${selectedRow?.id}`}>
                <MyButton disabled={!selectedRow?.id} variant="success">
                    수정
                </MyButton>
            </Link>
            <MyButton
                variant="danger"
                disabled={!selectedRow?.id}
                onClick={handleDelete}
            >
                삭제
            </MyButton>
        </span>
    );
}