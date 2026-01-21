"use client";

import MyModal from "@/components/ui/myModal";
import Form1 from "../../../_forms/form1";
import { useRouter } from "next/navigation";

export default function NewCommonCodeModal() {
  const router = useRouter();
  const handleClose = () => {
    router.back();
  };

  return (
    <MyModal isOpen={true} onClose={handleClose} title="공통코드 등록">
      <Form1 />
    </MyModal>
  );
}
