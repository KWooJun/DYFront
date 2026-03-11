import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { PageProvider } from "./context";
import Filter from "./_components/filter";
import ActionButtons from "./_components/buttons";


export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <PageProvider>
            <Template
                title="생산관리"
                subTitle="기간별/제품별 생산실적 조회"
                filter={<Filter />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
                {modal}
            </Template>
        </PageProvider>
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
