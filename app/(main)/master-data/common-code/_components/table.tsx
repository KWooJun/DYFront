"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useCommonCodePage } from "../commonCodePageContext";
import { useEffect } from "react";
import { TreeDetailType } from "../types";
import { useHeight } from "@/hooks/useHeight";

export default function Table() {
  const { selectedTree, selectedRow, setSelectedRow } = useCommonCodePage();
  const { data, isLoading } = useSWR<TreeDetailType[]>(
    selectedTree
      ? `/api/master-data/common-code?categoryId=${selectedTree.masterId}`
      : null,
    fetcher.get,
  );
  const { floor } = useHeight(110);

  useEffect(() => {
    console.log("selectedTree", selectedTree);
  }, [selectedTree]);

  const columns = [
    { accessorKey: "commonGroup", header: "그룹" },
    { accessorKey: "code", header: "코드" },
    { accessorKey: "codeName", header: "코드명" },
    { accessorKey: "remark", header: "비고" },
    { accessorKey: "isActive", header: "미사용" },
  ];

  const handleRowClick = (row: TreeDetailType) => {
    setSelectedRow(row);
  };

  return (
    <div className="relative flex-1">
      {isLoading && <Spinner />}
      <MainTable
        data={data || []}
        onRowClick={handleRowClick}
        selectedRowId={selectedRow?.id}
        columns={columns}
        pageSize={floor}
      />
    </div>
  );
}
