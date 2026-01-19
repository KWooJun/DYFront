import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import Filter from "./_components/filter";
import Buttons from "./_components/buttons";
import { ReceivingRegisterPageProvider } from "./receivingRegisterPageContext";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <ReceivingRegisterPageProvider>
      <Template
        title="입고관리"
        subTitle="입고정보 등록"
        filter={<Filter />}
        actionButtons={<Buttons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
      {modal}
    </ReceivingRegisterPageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <Skeleton />
    </MainLayout>
  );
}
