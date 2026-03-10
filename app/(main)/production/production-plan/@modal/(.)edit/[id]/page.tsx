"use client";

import MyModal from "@/components/ui/myModal";
import PlanForm1 from "../../../_forms/planForm1";
import { useRouter } from "next/navigation";

export default function EditPlanModal() {
    const router = useRouter();
    return (
        <MyModal isOpen={true} onClose={() => router.back()} title="달계획 수정">
            <PlanForm1 isEdit />
        </MyModal>
    );
}