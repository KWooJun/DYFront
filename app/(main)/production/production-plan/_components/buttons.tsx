"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useProductionPlanPage } from "../productionPlanPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";

export default function Buttons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedPlan, setSelectedPlan, setSelectedDetail } = useProductionPlanPage();

    const handleDeletePlan = async () => {
        try {
            const confirm = await showConfirm("달계획을 삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/production/production-plan?id=${selectedPlan?.id}`);
            await mutate("/api/production/production-plan");
            setSelectedPlan(null);
            setSelectedDetail(null);
            showSuccess("달계획이 삭제되었습니다.");
        } catch (error) {
            showError("달계획 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
            <Link href="/production/production-plan/new">
                <MyButton>등록</MyButton>
            </Link>
            <Link href={`/production/production-plan/edit/${selectedPlan?.id}`}>
                <MyButton disabled={!selectedPlan?.id} variant="success">
                    수정
                </MyButton>
            </Link>
            <MyButton
                variant="danger"
                disabled={!selectedPlan?.id}
                onClick={handleDeletePlan}
            >
                삭제
            </MyButton>
        </span>
    );
}