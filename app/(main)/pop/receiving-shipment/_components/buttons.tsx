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
    const { data } = useSWR<InOutType[]>("/api/pop/receiving-shipment", fetcher.get);

    const latestId = (() => {
        if (!data || !selectedRow?.itemName || !selectedRow?.spec) return null;
        const sameItem = data.filter(
            (d) => d.itemName === selectedRow.itemName && d.spec === selectedRow.spec
        );
        if (sameItem.length === 0) return null;
        return sameItem.reduce((latest, cur) => {
            return new Date(cur.inoutDate ?? "") > new Date(latest.inoutDate ?? "") ? cur : latest;
        }).id ?? null;
    })();
    const isLatest = selectedRow?.id === latestId;

    const handleDelete = async () => {
        try {
            const confirm = await showConfirm(`삭제하시겠습니까?`);
            if (!confirm.isConfirmed) return;
            await fetcher.delete(`/api/pop/receiving-shipment/${selectedRow?.id}`);
            await mutate("/api/pop/receiving-shipment");
            setSelectedRow(null);
            showSuccess("입고/출고가 성공적으로 삭제되었습니다.");
        } catch (error) {
            console.error("입고/출고 삭제 오류:", error);
            showError("입고/출고 삭제 실패");
        }
    };

    return (
        <span className="flex justify-end gap-2">
      <Link href="/pop/receiving-shipment/new">
        <MyButton>등록</MyButton>
      </Link>
      <Link href={`/pop/receiving-shipment/edit/${selectedRow?.id || ""}`}>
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
