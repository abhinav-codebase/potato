import { requireAuth } from "@/features/auth/lib/auth-guard";

export default async function DashboardPage() {
  const session = await requireAuth();

  return (
    <main className="space-y-4 p-8">
      <h1>Dashboard</h1>

      <p>Welcome, {session.user.name}!</p>
      <p>{session.user.email}</p>
    </main>
  );
}
