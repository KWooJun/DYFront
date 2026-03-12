"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useProductPage } from "../productPageContext";
import { ProductType } from "../types";
import { useHeight } from "@/hooks/useHeight";
import {InOutType} from "@/app/(main)/pop/receiving-shipment/types";
import { useRouter } from "next/navigation";

export default function Table() {
  const router = useRouter();
  const { selectedRow, setSelectedRow, clientFilters } = useProductPage();
  const { data, isLoading } = useSWR<ProductType[]>(
      "/api/master-data/product",
      fetcher.get,
  );
  const { floor } = useHeight(110);

  const filteredData = (data || []).filter((item) => {
    const matchCategory = !clientFilters.categoryName || item.categoryName === clientFilters.categoryName;
    const matchProduct = !clientFilters.productName || item.productName.includes(clientFilters.productName);
    return matchCategory && matchProduct;
  });

  const columns = [
    {
      accessorKey: "type",
      header: "구분",
      cell: () => "완제품",
    },
    { accessorKey: "categoryName", header: "품목" },
    { accessorKey: "productName", header: "품명" },
    {
      accessorKey: "size",
      header: "규격",
      cell: ({ row }: any) =>
          `${row.original.width ?? 0} * ${row.original.depth ?? 0} * ${row.original.height ?? 0}`,
    },
    { accessorKey: "unit", header: "규격단위" },
    { accessorKey: "weight", header: "무게" },
    { accessorKey: "materialsName", header: "원자재" },
    { accessorKey: "createdAt", header: "등록일" },
    { accessorKey: "note", header: "비고" },
  ];

  const handleRowDoubleClick = (row: InOutType) => {
    if (row.id) {
      router.push(`/master-data/product/edit/${row.id}`);
    }
  };

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={filteredData}
            onRowClick={(row: ProductType) => setSelectedRow(row)}
            selectedRowId={selectedRow?.id}
            onRowDoubleClick={handleRowDoubleClick}
            columns={columns}
            fitDataRows
        />
      </div>
  );
}