import RecipeForm from "@/features/recipe/components/recipe-form";

export default function CreateRecipePage() {
  return (
    <main className="container mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Create a recipe</h1>
      <p className="text-muted-foreground mt-2">
        Share your recipe with the community.
      </p>

      <RecipeForm />
    </main>
  );
}
