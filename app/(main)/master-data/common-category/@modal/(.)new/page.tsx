// common-category/@modal/new/page.tsx
"use client";

import MyModal from "@/components/ui/myModal";
import Form1 from "../../_forms/form1";
import { useRouter } from "next/navigation";

export default function NewCommonCategoryModal() {
    const router = useRouter();
    const handleClose = () => {
        router.back();
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="카테고리 등록">
            <Form1 />
        </MyModal>
    );
}