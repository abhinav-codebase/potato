import { z } from "zod";

export const recipeSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100),
  desc: z.string().trim().min(1, "Description is required").max(500),
  ingredients: z.array(z.string().trim().min(1)).min(1),
  image: z.string().trim().min(1, "Image is required"),
  instructions: z.array(z.string().trim().min(1)).min(1),
});

export type RecipeFormValues = z.infer<typeof recipeSchema>;
