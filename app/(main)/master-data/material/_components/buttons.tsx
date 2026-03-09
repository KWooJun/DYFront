"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useRawMaterialPage } from "../rawMaterialPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";

export default function Buttons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow } = useRawMaterialPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm("삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/master-data/material?id=${selectedRow?.id}`);
            await mutate("/api/master-data/raw-material");
            setSelectedRow(null);
            showSuccess("원자재가 삭제되었습니다.");
        } catch (error) {
            console.error("원자재 삭제 오류:", error);
            showError("원자재 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/master-data/material/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/master-data/material/edit/${selectedRow?.id}`}>
        <MyButton disabled={!selectedRow?.id} variant="success">
          수정
        </MyButton>
      </Link>
      <MyButton
          variant="danger"
          disabled={!selectedRow?.id}
          onClick={handleDelete}
      >
        삭제
      </MyButton>
    </span>
    );
}