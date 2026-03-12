import { ProductionReportPageProvider } from "./productionReportPageContext";
import Template from "@/components/layout/template";
import Filter from "./_components/filter";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Layout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
    return (
        <ProductionReportPageProvider>
            <Template
                title="생산관리"
                subTitle="생산일보"
                filter={<Filter />}
            >
                <Suspense fallback={<Skeleton />}>{children}</Suspense>
            </Template>
            {modal}
        </ProductionReportPageProvider>
    );
}