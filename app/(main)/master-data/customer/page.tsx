"use client";

import MainLayout from "@/components/layout/mainLayout";

import Title from "@/components/ui/title";
import MainTable from "@/components/ui/mainTable";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

interface Customer {
  id: string;
  account_number: string | null;
  address: string | null;
  business_number: string | null;
  contact: string | null;
  customer_name: string | null;
  department_name: string | null;
  division: string | null;
  fax: string | null;
  manager: string | null;
  name: string;
  phone_number: string | null;
  position: string | null;
  representative_name: string | null;
  is_active: number;
}

export default function Page() {
  const { data, error, isLoading } = useSWR<Customer[]>(
    "/api/master-data/customer",
    fetcher
  );

  console.log("data", data);

  const columns = [
    {
      accessorKey: "id",
    },
    {
      accessorKey: "account_number",
    },
    {
      accessorKey: "address",
    },
    {
      accessorKey: "business_number",
    },
    {
      accessorKey: "contract",
    },
    {
      accessorKey: "customer_name",
    },
  ];

  if (error) {
    console.error("Customer data fetch error:", error);
    return <div>데이터를 불러오는데 실패했습니다: {error.message}</div>;
  }
  if (isLoading) return <div>로딩 중...</div>;

  return (
    <div>
      <Title title="기준정보" subTitle="고객사 등록" />
      <MainLayout direction="row" gap={4} wrap={false}>
        <MainTable columns={columns} data={data || []} className="flex-1" />
        <MainTable columns={columns} data={[]} className="flex-1" />
      </MainLayout>
    </div>
  );
}
