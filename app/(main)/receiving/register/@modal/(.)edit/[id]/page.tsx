"use client";

import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import { useRouter } from "next/navigation";

export default function EditModal() {
  const router = useRouter();
  const handleClose = () => {
    router.back();
  };

  return (
    <MyModal isOpen={true} onClose={handleClose} title="입고 수정">
      <Form2 />
    </MyModal>
  );
}
