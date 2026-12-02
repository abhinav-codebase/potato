"use server";

import { recipesCollection } from "@/features/recipe/lib/recipe.collection";

export async function getAllRecipes() {
  const recipes = await recipesCollection
    .find({ isDeleted: false })
    .sort({ createdAt: -1 })
    .toArray();

  return recipes.map((recipe) => ({
    ...recipe,
    _id: recipe._id.toString(),
  }));
}
