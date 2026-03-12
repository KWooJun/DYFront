"use client";

import MainTable from "@/components/ui/mainTable";
import Spinner from "@/components/ui/spinners";
import { fetcher } from "@/libs/fetcher";
import useSWR from "swr";
import { useCustomerPage } from "../customerPageContext";
import { CustomerType } from "../types";
import { useHeight } from "@/hooks/useHeight";
import {InOutType} from "@/app/(main)/pop/receiving-shipment/types";
import { useRouter } from "next/navigation";

export default function Table() {
  const router = useRouter();
  const { selectedRow, setSelectedRow, clientFilters } = useCustomerPage();
  const { data, isLoading } = useSWR<CustomerType[]>(
      "/api/master-data/customer",
      fetcher.get,
  );
  const { floor } = useHeight(110);

  const filteredData = (data || []).filter((item) => {
    const matchCategory = !clientFilters.category || item.category === clientFilters.category;
    const matchName = !clientFilters.contractorName || item.contractorName?.includes(clientFilters.contractorName);
    const matchBusiness = !clientFilters.categoryBusiness || item.categoryBusiness?.includes(clientFilters.categoryBusiness);
    return matchCategory && matchName && matchBusiness;
  });

  const columns = [
    { accessorKey: "category", header: "구분" },
    { accessorKey: "contractorName", header: "거래처명" },
    { accessorKey: "categoryBusiness", header: "업종" },
    { accessorKey: "code", header: "사업자번호" },
    { accessorKey: "bossName", header: "대표자명" },
    { accessorKey: "phone", header: "전화번호" },
    { accessorKey: "fax", header: "팩스" },
    { accessorKey: "address", header: "주소" },
    { accessorKey: "createdAt", header: "등록일" },
    { accessorKey: "note", header: "비고" },
  ];

  const handleRowDoubleClick = (row: InOutType) => {
    if (row.id) {
      router.push(`/master-data/customer/edit/${row.id}`);
    }
  };

  return (
      <div className="relative flex-1">
        {isLoading && <Spinner />}
        <MainTable
            data={filteredData}
            onRowClick={(row: CustomerType) => setSelectedRow(row)}
            selectedRowId={selectedRow?.id}
            onRowDoubleClick={handleRowDoubleClick}
            columns={columns}
            fitDataRows
        />
      </div>
  );
}