"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useRawMaterialPage } from "../rawMaterialPageContext";
import { RawMaterialType } from "../types";
import { useHeight } from "@/hooks/useHeight";

export default function Table() {
  const { selectedRow, setSelectedRow, clientFilters } = useRawMaterialPage();
  const { data, isLoading } = useSWR<RawMaterialType[]>(
      "/api/master-data/material",
      fetcher.get,
  );
  const { floor } = useHeight(110);

  const filteredData = (data || []).filter((item) => {
    const matchCategory = !clientFilters.category || item.category === clientFilters.category;
    const matchName = !clientFilters.materialsName || item.materialsName?.includes(clientFilters.materialsName);
    const matchSize = !clientFilters.size || (
        `${item.width ?? 0} * ${item.depth ?? 0} * ${item.height ?? 0}`.includes(clientFilters.size)
    );
    return matchCategory && matchName && matchSize;
  });

  const columns = [
    { accessorKey: "category", header: "구분" },
    { accessorKey: "materialsName", header: "품명" },
    {
      accessorKey: "size",
      header: "규격 (가로*세로*두께)",
      cell: ({ row }: any) =>
          `${row.original.width ?? 0} * ${row.original.depth ?? 0} * ${row.original.height ?? 0}`,
    },
    { accessorKey: "unit", header: "단위" },
    { accessorKey: "createdAt", header: "등록일" },
    { accessorKey: "note", header: "비고" },
  ];

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={filteredData}
            onRowClick={(row: RawMaterialType) => setSelectedRow(row)}
            selectedRowId={selectedRow?.id}
            columns={columns}
            pageSize={floor}
        />
      </div>
  );
}