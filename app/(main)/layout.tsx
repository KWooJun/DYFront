import AppLayout from "@/components/layout/appLayout";
import MySidebar from "@/components/layout/sidebar";
import React from "react";

export default function MesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppLayout sidebar={<MySidebar />}>
      <div className="p-4">{children}</div>
    </AppLayout>
  );
}
