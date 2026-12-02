"use server";

import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth } from "@/features/auth/lib/auth";
import { recipesCollection } from "@/features/recipe/lib/recipe.collection";

export async function deleteRecipe(id: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  if (!ObjectId.isValid(id)) {
    throw new Error("Invalid recipe ID");
  }

  const result = await recipesCollection.updateOne(
    {
      _id: new ObjectId(id),
      author: session.user.id,
      isDeleted: false,
    },
    {
      $set: {
        isDeleted: true,
        updatedAt: new Date(),
      },
    },
  );

  if (result.matchedCount === 0) {
    throw new Error("Recipe not found or unauthorized");
  }

  return { success: true };
}
