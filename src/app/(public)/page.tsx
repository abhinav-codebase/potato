import { requireGuest } from "@/features/auth/lib/auth-guard";

export default async function HomePage() {
  await requireGuest();

  return (
    <main>
      <h1>Welcome to my application</h1>
      <p>testing changes</p>
      <p>testing deployment</p>
    </main>
  );
}
