// common-category/@modal/edit/[id]/page.tsx
"use client";

import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import { useRouter } from "next/navigation";

export default function EditCommonCategoryModal() {
  const router = useRouter();
  const handleClose = () => {
    router.back();
  };

  return (
      <MyModal isOpen={true} onClose={handleClose} title="카테고리 수정">
        <Form2 />
      </MyModal>
  );
}