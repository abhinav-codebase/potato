import { requireAuth } from "@/features/auth/lib/auth-guard";
import RecipeCard from "@/features/recipe/components/recipe-card";

export default async function DashboardPage() {
  const session = await requireAuth();

  return (
    <main className="space-y-4 p-8">
      <h1>Dashboard</h1>

      <p>Welcome, {session.user.name}!</p>
      <p>{session.user.email}</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <RecipeCard title="Chocolate Cake" time={45} />
        <RecipeCard title="Vegetable Soup" time={30} />
        <RecipeCard title="Chicken Biryani" time={60} />
        <RecipeCard title="Pasta Alfredo" time={25} />
        <RecipeCard title="Mango Cheesecake" time={90} />
      </div>
    </main>
  );
}
