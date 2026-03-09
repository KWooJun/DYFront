import MainLayout from "@/components/layout/mainLayout";
import Table from "./_components/table1";

export default function Page() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <Table />
        </MainLayout>
    );
}