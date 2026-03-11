"use client";

import Link from "next/link";
import MyButton from "@/components/ui/myButton";
import { usePage } from "../context";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import useSWR, { mutate } from "swr";
import {InOutType} from "@/app/(main)/pop/receiving-shipment/types";

export default function ActionButtons() {
    const { showError, showConfirm, showSuccess } = useAlert();
    const { selectedRow, setSelectedRow } = usePage();
    const { data } = useSWR<InOutType[]>("/api/material/stock-management", fetcher.get);

    const latestId = (() => {
        if (!data || !selectedRow?.stockItemId) return null;
        const sameItem = data.filter(
            (d: any) => d.stockItemId === selectedRow.stockItemId
        );
        if (sameItem.length === 0) return null;
        const latest = sameItem.reduce((a: any, b: any) => {
            return new Date(String(a.inoutDate ?? "")) > new Date(String(b.inoutDate ?? "")) ? a : b;
        });
        return latest.id ?? null;
    })();
    const isLatest = selectedRow?.id === latestId;

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/material/stock-management/${selectedRow?.id}`);
            await mutate("/api/material/stock-management");
            setSelectedRow(null);
            showSuccess("수불관리가 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("수불관리 삭제 오류:", error);
            showError("수불관리 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/material/stock-management/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/material/stock-management/edit/${selectedRow?.id || ""}`}>
        <MyButton variant="success" disabled={!selectedRow?.id || !isLatest}>
                    수정
                </MyButton>
      </Link>
      <MyButton
          variant="danger"
          disabled={!selectedRow?.id || !isLatest}
          onClick={() => handleDelete()}
      >
                삭제
        </MyButton>
    </span>
    );
}
