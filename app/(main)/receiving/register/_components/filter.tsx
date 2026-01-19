"use client";

import { useMemo } from "react";
import { useReceivingRegisterPage } from "../receivingRegisterPageContext";
import MyFilter from "@/components/ui/myFilter";

export default function Filter() {
  const { facetedValues, onSearch } = useReceivingRegisterPage();
  const filterOptions = useMemo(() => {
    return [
      {
        id: "customer_name",
        label: "업체명",
        type: "input",
        filterType: "client",
      },
      {
        id: "business_number",
        label: "사업자 등록번호",
        type: "input",
        filterType: "client",
      },
      {
        id: "representative_name",
        label: "대표자명",
        type: "input",
        filterType: "client",
      },
      {
        id: "contact",
        label: "전화번호",
        type: "input",
        filterType: "client",
      },
      {
        id: "fax",
        label: "FAX",
        type: "input",
        filterType: "client",
      },
      {
        id: "address",
        label: "주소",
        type: "input",
        filterType: "client",
      },
      {
        id: "account_number",
        label: "계좌번호",
        type: "input",
        filterType: "client",
      },
    ];
  }, [facetedValues]);

  return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}
