"use client";

import MyModal from "@/components/ui/myModal";
import ReportForm1 from "../../../_forms/reportForm1";
import { useRouter } from "next/navigation";

export default function EditModal() {
    const router = useRouter();
    return (
        <MyModal isOpen={true} onClose={() => router.back()} title="생산일보 수정">
            <ReportForm1 isEdit />
        </MyModal>
    );
}