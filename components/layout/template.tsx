import React from "react";
import Title from "@/components/ui/title";
import MainLayout from "@/components/layout/mainLayout";

interface TemplateProps {
  title: string;
  subTitle: string;
  filter?: React.ReactNode;
  actionButtons?: React.ReactNode;
  children: React.ReactNode;
  gap?: number;
}

export default function Template({
  title,
  subTitle,
  filter,
  actionButtons,
  children,
  gap = 3,
}: TemplateProps) {
  return (
    <MainLayout direction="column" gap={gap}>
      <Title title={title} subTitle={subTitle} />
      {filter}
      <MainLayout direction="column" gap={2} className="flex-1" wrap={false}>
        <div className="flex-shrink-0">{actionButtons}</div>
        {children}
      </MainLayout>
    </MainLayout>
  );
}
