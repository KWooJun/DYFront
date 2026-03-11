import { ProductionReportPageProvider } from "./productionReportPageContext";

export default function Layout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
    return (
        <ProductionReportPageProvider>
            {modal}
            {children}
        </ProductionReportPageProvider>
    );
}