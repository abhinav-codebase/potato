"use server";

import { headers } from "next/headers";
import { auth } from "@/features/auth/lib/auth";
import { recipesCollection } from "@/features/recipe/lib/recipe.collection";

export async function getMyRecipes() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  const recipes = await recipesCollection
    .find({
      author: session.user.id,
      isDeleted: false,
    })
    .sort({ createdAt: -1 })
    .toArray();

  return recipes.map((recipe) => ({
    ...recipe,
    _id: recipe._id.toString(),
  }));
}
