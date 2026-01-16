import { Suspense } from "react";
import { TableSkeleton } from "@/components/ui/skeleton";
import { CustomerPageProvider } from "./customerPageContext";
import Title from "@/components/ui/title";
import MainLayout from "@/components/layout/mainLayout";

function PageSkeleton() {
  return (
    <div>
      <Title title="기준정보" subTitle="고객사 등록" />
      <MainLayout direction="row" gap={4} wrap={false}>
        <TableSkeleton rows={8} />
      </MainLayout>
    </div>
  );
}

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <CustomerPageProvider>
      <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      {modal}
    </CustomerPageProvider>
  );
}
