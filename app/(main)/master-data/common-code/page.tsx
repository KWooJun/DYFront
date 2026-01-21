import MainLayout from "@/components/layout/mainLayout";
import FlexItem from "@/components/layout/flexItem";
import Tree from "./_components/tree";
import Table from "./_components/table";

export default async function Page() {
  return (
    <MainLayout direction="row" gap={4} wrap={false}>
      <FlexItem flex="320px">
        <Tree />
      </FlexItem>
      <FlexItem>
        <Table />
      </FlexItem>
    </MainLayout>
  );
}
