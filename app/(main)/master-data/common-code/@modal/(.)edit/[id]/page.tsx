"use client";

import MyModal from "@/components/ui/myModal";
import { useRouter } from "next/navigation";
import Form2 from "../../../_forms/form2";

export default function NewCommonCodeModal() {
  const router = useRouter();
  const handleClose = () => {
    router.back();
  };

  return (
    <MyModal isOpen={true} onClose={handleClose} title="공통코드 수정">
      <Form2 />
    </MyModal>
  );
}
