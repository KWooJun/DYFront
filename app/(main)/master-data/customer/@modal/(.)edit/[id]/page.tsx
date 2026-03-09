"use client";

import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import { useRouter } from "next/navigation";

export default function EditCustomerModal() {
  const router = useRouter();
  return (
      <MyModal isOpen={true} onClose={() => router.back()} title="거래처 수정">
        <Form2 />
      </MyModal>
  );
}