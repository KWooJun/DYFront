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
    const { data } = useSWR<InOutType[]>("/api/material/payment-management", fetcher.get);
    
    const isLatest = selectedRow?.id;

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/material/payment-management/${selectedRow?.id}`);
            await mutate("/api/material/payment-management");
            setSelectedRow(null);
            showSuccess("재고관리가 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("재고관리 삭제 오류:", error);
            showError("재고관리 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      {/*<Link href="/material/payment-management/new">*/}
      {/*  <MyButton>등록</MyButton>*/}
      {/*</Link>*/}
      <Link href={`/material/payment-management/edit/${selectedRow?.id || ""}`}>
        <MyButton variant="success" disabled={!selectedRow?.id || !isLatest}>
                    등록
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
