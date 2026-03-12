"use client";

import { useMemo } from "react";
import MyFilter from "@/components/ui/myFilter";
import { useProductPage } from "../productPageContext";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";

export default function Filter() {
  const { facetedValues, onSearch } = useProductPage();

  const { data: categoryData } = useSWR<{ id: number; categoryName: string }[]>(
      "/api/master-data/product/category-name",
      fetcher.get,
  );

  const filterOptions = useMemo(() => {
    return [
      {
        id: "categoryName",
        label: "품목",
        type: "select",
        filterType: "client",
        options: [
          { label: "전체", value: "" },
          ...(categoryData || []).map((c) => ({
            label: c.categoryName,
            value: c.categoryName,
          })),
        ],
      },
      {
        id: "productName",
        label: "품명",
        type: "input",
        filterType: "client",
        placeholder: "품명 검색",
      },
    ];
  }, [facetedValues, categoryData]);

  return <MyFilter filterOptions={filterOptions} onSearch={onSearch} />;
}