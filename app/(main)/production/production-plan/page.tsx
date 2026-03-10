import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import PlanTable from "./_components/planTable";
import DetailTable from "./_components/detailTable";

export default function Page() {
    return (
        <MainLayout direction="row" gap={4} wrap={false}>
            <FlexItem flex={0.5}>
                <PlanTable />
            </FlexItem>
            <FlexItem flex={1}>
                <DetailTable />
            </FlexItem>
        </MainLayout>
    );
}