import { requireAuth } from "@/features/auth/lib/auth-guard";
import DashboardNavbar from "@/features/dashboard/components/dashboard-navbar";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth();

  return (
    <>
      <DashboardNavbar />
      <main className="flex-1 px-10">{children}</main>
    </>
  );
}
