"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useProductionReportPage } from "../productionReportPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";

export default function Buttons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedReport, setSelectedReport } = useProductionReportPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm("생산일보를 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/production/production-report?id=${selectedReport?.id}`);
            await mutate("/api/production/production-report");
            setSelectedReport(null);
            showSuccess("생산일보가 삭제되었습니다.");
        } catch (error) {
            showError("생산일보 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/production/production-report/new">
                <MyButton>등록</MyButton>
            </Link>
            <Link href={`/production/production-report/edit/${selectedReport?.id}`}>
                <MyButton disabled={!selectedReport?.id} variant="success">
                    수정
                </MyButton>
            </Link>
            <MyButton
                variant="danger"
                disabled={!selectedReport?.id}
                onClick={handleDelete}
            >
                삭제
            </MyButton>
        </span>
    );
}