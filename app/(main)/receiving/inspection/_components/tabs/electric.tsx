"use client";

import SimpleTable from "@/components/ui/simpleTable";
import { usePage } from "../../context";
import useSWR from "swr";

export default function Electric() {
  const { selectedRow } = usePage();
  //   const {data, isLoading} = useSWR(selectedRow ? `/api/receiving/inspection/electric/`)
  const columns = [{ accessorKey: "", header: "" }];
  return <SimpleTable columns={columns} data={data || []} />;
}
