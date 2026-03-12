import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import { ProductionPlanPageProvider } from "./productionPlanPageContext";
import Buttons from "./_components/buttons";
import Filter from "./_components/filter";

export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <ProductionPlanPageProvider>
            <Template
                title="생산관리"
                subTitle="생산계획"
                filter={<Filter />}
                actionButtons={<Buttons />}
            >
                <Suspense fallback={<Skeleton />}>{children}</Suspense>
            </Template>
            {modal}
        </ProductionPlanPageProvider>
    );
}