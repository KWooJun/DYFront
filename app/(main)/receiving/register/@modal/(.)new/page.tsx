"use client";

import { useRouter } from "next/navigation";
import Form1 from "../../_forms/form1";
import MyModal from "@/components/ui/myModal";

export default function NewModal() {
  const router = useRouter();
  const handleClose = () => {
    router.back();
  };
  return (
    <MyModal isOpen={true} onClose={handleClose} title="입고정보 등록">
      <Form1 />
    </MyModal>
  );
}
