import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import { CommonCategoryPageProvider } from "./commonCategoryPageContext";
import Buttons from "./_components/buttons";

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <CommonCategoryPageProvider>
      <Template
        title="기준정보"
        subTitle="공통코드 등록"
        actionButtons={<Buttons />}
      >
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </Template>
      {modal}
    </CommonCategoryPageProvider>
  );
}

function PageSkeleton() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <FlexItem flex="320px">
        <Skeleton />
      </FlexItem>
      <FlexItem flex={1}>
        <Skeleton />
      </FlexItem>
    </MainLayout>
  );
}
