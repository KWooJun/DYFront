import AppLayout from "@/components/layout/appLayout";
import MySidebar from "@/components/layout/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AppLayout sidebar={<MySidebar />}>
      <div className="p-4">{children}</div>
    </AppLayout>
  );
}
