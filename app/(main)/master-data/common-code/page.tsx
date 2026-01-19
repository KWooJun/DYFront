import Template from "@/components/layout/template";
import MainLayout from "@/components/layout/mainLayout";
// import Table1 from "./_components/table1";
// import Table2 from "./_components/table2";
// import ActionButtons from "./_components/actionButtons";
// import Filter from "./_components/filter";
import FlexItem from "@/components/layout/flexItem";

export default async function Page() {
  return (
    <Template
      title="기준정보"
      subTitle="공통코드"
      // filter={<Filter />}
      // actionButtons={<ActionButtons />}
    >
      <MainLayout direction="row" gap={4} wrap={false}>
        {/* <FlexItem flex={1.5}>
          <Table1 />
        </FlexItem>
        <FlexItem flex={1}>
          <Table2 />
        </FlexItem> */}
        <span>공통코드 하는중</span>
      </MainLayout>
    </Template>
  );
}
