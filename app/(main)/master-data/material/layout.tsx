import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import Template from "@/components/layout/template";
import { RawMaterialPageProvider } from "./rawMaterialPageContext";
import Buttons from "./_components/buttons";

export default function Layout({
                                   children,
                                   modal,
                               }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <RawMaterialPageProvider>
            <Template
                title="기준정보"
                subTitle="원자재 관리"
                actionButtons={<Buttons />}
            >
                <Suspense fallback={<Skeleton />}>{children}</Suspense>
            </Template>
            {modal}
        </RawMaterialPageProvider>
    );
}