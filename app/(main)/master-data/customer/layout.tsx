//레이아웃 및 스캘래톤 관리
import { Suspense } from "react";
import { TableSkeleton } from "@/components/ui/skeleton";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<TableSkeleton rows={8} />}>
      {children}
    </Suspense>
  );
}