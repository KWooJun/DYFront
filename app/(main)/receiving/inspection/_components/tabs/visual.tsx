"use client";

import SimpleTable from "@/components/ui/simpleTable";
import useSWR from "swr";
import { usePage } from "../../context";
import { fetcher } from "@/libs/fetcher";
import { VisualType } from "../../types";

export default function Visual() {
  const { selectedRow } = usePage();
  const { data, isLoading } = useSWR<VisualType[]>(
    selectedRow
      ? `/api/receiving/inspection/visual?id=${selectedRow.id}`
      : null,
    fetcher.get,
  );

  const transformedData =
    data && data.length > 0
      ? [
          {
            order0: data.find((item) => item.order === 0)?.testResult || "",
            order1: data.find((item) => item.order === 1)?.testResult || "",
            order2: data.find((item) => item.order === 2)?.testResult || "",
            order3: data.find((item) => item.order === 3)?.testResult || "",
            order4: data.find((item) => item.order === 4)?.testResult || "",
            order5: data.find((item) => item.order === 5)?.testResult || "",
            order6: data.find((item) => item.order === 6)?.testResult || "",
            order7: data.find((item) => item.order === 7)?.testResult || "",
            order8: data.find((item) => item.order === 8)?.testResult || "",
            order9: data.find((item) => item.order === 9)?.testResult || "",
            order10: data.find((item) => item.order === 10)?.testResult || "",
            order11: data.find((item) => item.order === 11)?.testResult || "",
          },
        ]
      : [];

  const columns = [
    {
      header: "고정자 STATOR",
      columns: [
        { accessorKey: "order0", header: "외관 상태\nFrame exterior" },
        {
          accessorKey: "order1",
          header:
            "고정볼트 상태 및 아이마킹\nPole bolt & Base bolt (Eye marking)",
        },
        { accessorKey: "order2", header: "철심 상태\nField Interpole Core" },
        { accessorKey: "order3", header: "권선 절연물 상태\nCoil insulation" },
      ],
    },
    {
      header: "회전자 ROTOR",
      columns: [
        { accessorKey: "order4", header: "외관 상태\nRotor exterior" },
        {
          accessorKey: "order5",
          header: "단락환 상태\nBar end Ring",
        },
        { accessorKey: "order6", header: "철심 상태\nRotor Core" },
        { accessorKey: "order7", header: "무게추 상태\nWeight Ring" },
        { accessorKey: "order8", header: "축 상태\nShaft surface" },
      ],
    },
    {
      header: "부품 PARTS",
      columns: [
        {
          accessorKey: "order9",
          header: "하우징 커버 등 체결부품\nHousing / Cover",
        },
        {
          accessorKey: "order10",
          header: "임펠러\nImpeller / Fan",
        },
        { accessorKey: "order11", header: "통풍관\nCasing" },
      ],
    },
  ];
  return <SimpleTable columns={columns} data={transformedData} />;
}
