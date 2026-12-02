"use server";

import { headers } from "next/headers";
import { auth } from "@/features/auth/lib/auth";
import { recipesCollection } from "@/features/recipe/lib/recipe.collection";
import {
  type RecipeFormValues,
  recipeSchema,
} from "@/features/recipe/lib/recipe.schema";

export async function createRecipe(values: RecipeFormValues) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  const parsed = recipeSchema.safeParse(values);

  if (!parsed.success) {
    throw new Error("Invalid recipe data");
  }

  const now = new Date();

  const recipe = {
    ...parsed.data,
    author: session.user.id,
    isDeleted: false,
    createdAt: now,
    updatedAt: now,
  };

  const result = await recipesCollection.insertOne(recipe);

  return {
    success: true,
    recipeId: result.insertedId.toString(),
  };
}
