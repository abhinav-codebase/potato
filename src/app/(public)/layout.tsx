import { requireGuest } from "@/features/auth/lib/auth-guard";
import PublicNavbar from "@/features/public/components/public-navbar";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireGuest();

  return (
    <>
      <PublicNavbar />
      <main className="flex-1 px-10">{children}</main>
    </>
  );
}
