"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { useCommonCategoryPage } from "../commonCategoryPageContext";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { CommonCategoryType } from "../types";

export default function Buttons() {
    const { showError, showConfirm } = useAlert();
    const { selectedRow, setSelectedRow } = useCommonCategoryPage();

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm("삭제하시겠습니까?");
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/master-data/common-category?id=${selectedRow?.id}`);
            await mutate("/api/master-data/common-category");

            // 삭제 후 부모(대분류)를 선택 상태로 유지
            const parentId = selectedRow?.parentId;
            const allData = await fetcher.get<CommonCategoryType[]>("/api/master-data/common-category");
            const parent = allData.find((item) => item.id === parentId);
            setSelectedRow(parent ?? null);
        } catch (error) {
            console.error("카테고리 삭제 오류:", error);
            showError("카테고리 삭제 실패");
        }
    };
    return (
        <span className="flex justify-end gap-2">
      <Link href="/master-data/common-category/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/master-data/common-category/edit/${selectedRow?.id}`}>
        <MyButton
            disabled={!selectedRow?.id}
            variant="success"
        >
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