import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { CustomerPageProvider } from "./customerPageContext";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import Filter from "./_components/filter";
import ActionButtons from "./_components/actionButtons";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <CustomerPageProvider>
      <Template
        title="기준정보"
        subTitle="고객사 등록"
        filter={<Filter />}
        actionButtons={<ActionButtons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
      {modal}
    </CustomerPageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <FlexItem flex={1.5}>
        <Skeleton />
      </FlexItem>
      <FlexItem flex={1}>
        <Skeleton />
      </FlexItem>
    </MainLayout>
  );
}
