import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { MaterialStatusPageProvider  } from "./context";
import Filter from "./_components/filter";


export default function Layout({
                                   children,
                               }: {
    children: React.ReactNode;
}) {
    return (
        <MaterialStatusPageProvider >
            <Template
                title="모니터링"
                subTitle="실시간재고 모니터링"
                filter={<Filter />}
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
            </Template>
        </MaterialStatusPageProvider >
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="column" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
