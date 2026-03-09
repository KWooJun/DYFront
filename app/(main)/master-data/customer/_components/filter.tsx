"use client";

import { useCustomerPage } from "../customerPageContext";

export default function Filter() {
  const { searchKeyword, setSearchKeyword } = useCustomerPage();

  return (
      <input
          className="px-2 py-1 border border-gray-300 rounded text-sm"
          placeholder="거래처명 검색"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
      />
  );
}