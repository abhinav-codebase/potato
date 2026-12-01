import { requireGuest } from "@/shared/lib/auth-guard";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireGuest();

  return children;
}
