"use client";

import MyButton from "@/components/ui/myButton";
import Link from "next/link";
import { usePage } from "../context";

export default function Buttons() {
  const { selectedRow } = usePage();
  return (
    <span className="flex justify-end gap-2">
      <Link href={"/receiving/register/new"}>
        <MyButton>등록</MyButton>
      </Link>

      <Link href={`/receiving/register/edit/${selectedRow?.id}`}>
        <MyButton variant="success">수정</MyButton>
      </Link>

      <MyButton variant="danger">삭제</MyButton>
    </span>
  );
}
