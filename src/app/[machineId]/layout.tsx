import AppHeader from "@/src/components/layouts/app-header";
import { formatMachineName } from "@/src/lib/utils";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ machineId: string }>;
}) {
  const { machineId } = await params;
  const title = formatMachineName(machineId);
  return (
    <>
      <AppHeader title={`${title} Production Details`} />
      {children}
    </>
  );
}
