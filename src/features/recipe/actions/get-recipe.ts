"use server";

import { ObjectId } from "mongodb";
import { recipesCollection } from "@/features/recipe/lib/recipe.collection";

export async function getRecipe(id: string) {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  const recipe = await recipesCollection.findOne({
    _id: new ObjectId(id),
    isDeleted: false,
  });

  if (!recipe) {
    return null;
  }

  return {
    ...recipe,
    _id: recipe._id.toString(),
  };
}
