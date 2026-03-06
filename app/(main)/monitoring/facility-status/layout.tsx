import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
import { FacilityStatusPageProvider  } from "./context";


export default function Layout({
                                   children,
                               }: {
    children: React.ReactNode;
}) {
    return (
        <FacilityStatusPageProvider >
            <Template
                title="모니터링"
                subTitle="설비상태 모니터링"
            >
                <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
            </Template>
        </FacilityStatusPageProvider >
    );
}

function PageSkeleton() {
    return (
        <MainLayout direction="column" gap={4} wrap={false}>
            <Skeleton />
        </MainLayout>
    );
}
