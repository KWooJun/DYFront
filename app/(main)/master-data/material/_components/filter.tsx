"use client";

import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";
import { useRawMaterialPage } from "../rawMaterialPageContext";

export default function Filter() {
  const { facetedValues, onSearch } = useRawMaterialPage();

  const filterOptions = useMemo(() => [
    {
      id: "category",
      label: "구분",
      type: "select",
      filterType: "client",
      options: [
        { label: "전체", value: "" },
        { label: "원자재", value: "원자재" },
        { label: "부자재", value: "부자재" },
        { label: "기타자재", value: "기타자재" },
      ],
    },
    {
      id: "materialsName",
      label: "품명",
      type: "input",
      filterType: "client",
      placeholder: "품명 검색",
    },
    {
      id: "size",
      label: "규격",
      type: "input",
      filterType: "client",
      placeholder: "규격 검색",
    },
  ], [facetedValues]);

  return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}