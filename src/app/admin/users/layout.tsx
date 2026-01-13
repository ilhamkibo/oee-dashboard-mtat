import AppHeader from "@/src/components/layouts/app-header";

export default async function UserManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppHeader title="User Management" />
      {children}
    </>
  );
}
