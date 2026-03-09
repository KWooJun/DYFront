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
                title="품질관리"
                subTitle="품질이력관리"
                filter={<Filter />}
                actionButtons={<ActionButtons />}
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
            <Skeleton />
        </MainLayout>
    );
}
