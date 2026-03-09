"use client";

import MyModal from "@/components/ui/myModal";
import Form1 from "../../_forms/form1";
import { useRouter } from "next/navigation";

export default function NewRawMaterialModal() {
  const router = useRouter();
  return (
      <MyModal isOpen={true} onClose={() => router.back()} title="원자재 등록">
        <Form1 />
      </MyModal>
  );
}