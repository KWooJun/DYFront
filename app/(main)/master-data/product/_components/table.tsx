"use client";

import MainTable from "@/components/ui/mainTable";
import useSWR from "swr";
import { ProductType } from "../types";
import { backendFetcher } from "@/libs/backendFetcher";
import Spinner from "@/components/ui/spinners";
import { useProductPage } from "../productPageContext";

export default function Table() {
  const { data, error, isLoading } = useSWR<ProductType[]>(
    "/productMange",
    backendFetcher.get,
  );
  const { selectedRow, setSelectedRow, clientFilters, setFacetedValues } =
    useProductPage();
  const handleRowClick = (row: ProductType) => {
    setSelectedRow(row);
  };
  const columns = [
    {
      accessorKey: "productName",
      header: "제품명",
      cell: ({ row }: any) => (
        <span className="flex justify-start">{row.original.productName}</span>
      ),
    },
    {
      accessorKey: "customerName",
      header: "업체명",
      cell: ({ row }: any) => (
        <span className="flex justify-start">{row.original.customerName}</span>
      ),
    },
    {
      accessorKey: "departmentName",
      header: "부서명",
    },
    {
      accessorKey: "manufacturingCompany",
      header: "제조사",
      meta: { width: "100px" },
    },
    {
      accessorKey: "manufacturingDate",
      header: "제조연도",
      meta: { width: "70px" },
    },
    {
      accessorKey: "serialNumber",
      header: "일련번호",
      cell: ({ row }: any) => (
        <span className="flex justify-start">{row.original.serialNumber}</span>
      ),
      meta: { width: "120px" },
    },
    {
      accessorKey: "ratedVoltage",
      header: "정격전압",
      cell: ({ row }: any) => (
        <span className="flex justify-end">
          {row.original.ratedVoltage.toLocaleString()} [V]
        </span>
      ),
      meta: { width: "90px" },
    },
    {
      accessorKey: "ratedBattle",
      header: "정격전류",
      cell: ({ row }: any) => (
        <span className="flex justify-end">
          {row.original.ratedBattle.toLocaleString()} [A]
        </span>
      ),
      meta: { width: "90px" },
    },
    {
      accessorKey: "ratedCapacity",
      header: "정격용량",
      cell: ({ row }: any) => (
        <span className="flex justify-end">
          {row.original.ratedCapacity.toLocaleString()} [kVA]
        </span>
      ),
      meta: { width: "90px" },
    },
    {
      accessorKey: "insulationGrade",
      header: "절연등급",
      meta: { width: "90px" },
    },
    // { accessorKey: "createdAt" },
  ];
  return (
    <div className="relative flex-1">
      {isLoading && <Spinner />}
      <MainTable
        columns={columns}
        data={data || []}
        onRowClick={handleRowClick}
        selectedRowId={selectedRow?.id}
        filters={clientFilters}
        onFacetedValues={setFacetedValues}
      />
    </div>
  );
}
