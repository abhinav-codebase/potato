"use server";

import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth } from "@/features/auth/lib/auth";
import { recipesCollection } from "@/features/recipe/lib/recipe.collection";
import {
  type RecipeFormValues,
  recipeSchema,
} from "@/features/recipe/lib/recipe.schema";

export async function updateRecipe(id: string, values: RecipeFormValues) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  if (!ObjectId.isValid(id)) {
    throw new Error("Invalid recipe ID");
  }

  const parsed = recipeSchema.safeParse(values);

  if (!parsed.success) {
    throw new Error("Invalid recipe data");
  }

  const result = await recipesCollection.updateOne(
    {
      _id: new ObjectId(id),
      author: session.user.id,
      isDeleted: false,
    },
    {
      $set: {
        ...parsed.data,
        updatedAt: new Date(),
      },
    },
  );

  if (result.matchedCount === 0) {
    throw new Error("Recipe not found or unauthorized");
  }

  return { success: true };
}
