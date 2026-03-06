import MainLayout from "@/components/layout/mainLayout";
import Table1 from "./_components/table1";
import Graph from "./_components/graph";

export default async function Page() {
    return (
        <MainLayout direction="column" gap={4} wrap={false}>
            <Table1 />
            <Graph />
        </MainLayout>
    );
}