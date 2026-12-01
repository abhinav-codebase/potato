import { requireAuth } from "@/lib/auth-guard";
import { LogoutButton } from "@/components/logout-button";

export default async function DashboardPage() {
  const session = await requireAuth();

  return (
    <main className="p-8 space-y-4">
      <h1>Dashboard</h1>

      <p>Welcome, {session.user.name}!</p>
      <p>{session.user.email}</p>

      <LogoutButton />
    </main>
  );
}
