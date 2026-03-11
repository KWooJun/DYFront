"use client";

import MyModal from "@/components/ui/myModal";
import DetailForm1 from "../../../_forms/detailForm1";
import { useRouter } from "next/navigation";

export default function NewDetailModal() {
    const router = useRouter();
    return (
        <MyModal isOpen={true} onClose={() => router.back()} title="일계획 등록">
            <DetailForm1 />
        </MyModal>
    );
}