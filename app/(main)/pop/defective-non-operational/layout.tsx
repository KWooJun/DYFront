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
                title="POP"
                subTitle="불량/비가동 등록"
                filter={
                    <div className="mobile-filter">
                        <style>{`
            .mobile-filter > div > div:first-child {
                display: flex !important;
                width: 100% !important;
                flex: 1 !important;
            }
            .mobile-filter > div > div:first-child > div {
                flex: 1 !important;
                border: none !important;
            }
            .mobile-filter > div {
                gap: 8px !important;
            }
        `}</style>
                        <Filter />
                    </div>
                }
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
        </MainLayout>
    );
}
