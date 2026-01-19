"use client";

import MyButton from "@/components/ui/myButton";
import { useAlert } from "@/hooks/useAlert";
import Link from "next/link";
import { useProductPage } from "../productPageContext";

export default function Buttons() {
  const { showError, showConfirm } = useAlert();
  const { selectedRow, setSelectedRow } = useProductPage();

  const handleDelete = async () => {
    // try {
    //   const confirm = await showConfirm(`삭제하시겠습니까?`);
    //   if (!confirm.isConfirmed) return;
    //   await fetcher.delete(`/api/master-data/customer?id=${selectedRow?.id}`);
    //   await mutate("/api/master-data/customer");
    //   setSelectedRow(null);
    // } catch (error) {
    //   console.error("고객사 삭제 오류:", error);
    //   showError("고객사 삭제 실패");
    // }
  };

  return (
    <span className="flex justify-end gap-2">
      <Link href="/master-data/product/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/master-data/product/edit/${selectedRow?.id || ""}`}>
        <MyButton variant="success" disabled={!selectedRow?.id}>
          수정
        </MyButton>
      </Link>
      <MyButton
        variant="danger"
        disabled={!selectedRow?.id}
        onClick={() => handleDelete()}
      >
        삭제
      </MyButton>
    </span>
  );
}
