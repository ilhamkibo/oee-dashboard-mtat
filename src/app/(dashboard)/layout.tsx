import AppHeader from "@/src/components/layouts/app-header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppHeader title="OEE Dashboard" />
      {children}
    </>
  );
}
