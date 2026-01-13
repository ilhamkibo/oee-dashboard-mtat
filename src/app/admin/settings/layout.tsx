import AppHeader from "@/src/components/layouts/app-header";

export default async function ParameterSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppHeader title="Parameter Settings" />
      {children}
    </>
  );
}
