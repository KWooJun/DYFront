"use client";

import { useProductPage } from "../productPageContext";

export default function Filter() {
  const { facetedValues, onSearch } = useProductPage();
  const filterOptions = [{ id: "productName" , header: ''}];
}
