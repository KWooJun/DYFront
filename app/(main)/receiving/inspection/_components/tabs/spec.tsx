"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { usePage } from "../../context";
import { fetcher } from "@/libs/fetcher";
import { SpecType } from "../../types";

export default function Spec() {
  const { selectedRow } = usePage();
  const { data, isLoading } = useSWR<SpecType[]>(
    selectedRow ? `/api/receiving/inspection/spec?id=${selectedRow.id}` : null,
    fetcher.get,
  );

  const columns = [
    { accessorKey: "tester", header: "시험자" },
    { accessorKey: "temperature", header: "온도" },
    { accessorKey: "humidity", header: "습도" },
    { accessorKey: "manufacturingDate", header: "제조연도" },
    { accessorKey: "manufacturingCompany", header: "제작사" },
    { accessorKey: "serialNumber", header: "일련번호" },
    { accessorKey: "ratedCapacity", header: "정격용량" },
    { accessorKey: "ratedBattle", header: "정격전압" },
    { accessorKey: "ratedVoltage", header: "정격전류" },
    { accessorKey: "insulationGrade", header: "절연등급" },
  ];
  return <SimpleTable columns={columns} data={data || []} />;
}
