"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { createRecipe } from "@/features/recipe/actions/create-recipe";
import {
  type RecipeFormValues,
  recipeSchema,
} from "@/features/recipe/lib/recipe.schema";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";

export default function RecipeForm() {
  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      title: "",
      desc: "",
      image: "",
      ingredients: [""],
      instructions: [""],
    },
  });

  const router = useRouter();

  const ingredients = useWatch({
    control: form.control,
    name: "ingredients",
  });

  function addIngredient() {
    form.setValue("ingredients", [...ingredients, ""], {
      shouldDirty: true,
    });
  }

  function removeIngredient(index: number) {
    form.setValue(
      "ingredients",
      ingredients.filter((_, i) => i !== index),
      { shouldDirty: true },
    );
  }

  const instructions = useWatch({
    control: form.control,
    name: "instructions",
  });

  function addInstruction() {
    form.setValue("instructions", [...instructions, ""], {
      shouldDirty: true,
    });
  }

  function removeInstruction(index: number) {
    form.setValue(
      "instructions",
      instructions.filter((_, i) => i !== index),
      { shouldDirty: true },
    );
  }

  const isSubmitting = form.formState.isSubmitting;

  return (
    <form
      className="mt-8 space-y-6"
      onSubmit={form.handleSubmit(async (values) => {
        try {
          await createRecipe(values);
          toast.success("Recipe created successfully");
          router.push("/dashboard");
          router.refresh();
        } catch {
          toast.error("Failed to create recipe");
        }
      })}
    >
      <div className="space-y-2">
        <Label htmlFor="title">Recipe title</Label>
        <Input
          id="title"
          placeholder="e.g. Homemade Pizza"
          {...form.register("title")}
        />
        {form.formState.errors.title && (
          <p className="text-destructive text-sm">
            {form.formState.errors.title.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="desc">Description</Label>
        <Textarea
          id="desc"
          placeholder="Describe your recipe..."
          {...form.register("desc")}
        />
        {form.formState.errors.desc && (
          <p className="text-destructive text-sm">
            {form.formState.errors.desc.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">Image URL</Label>
        <Input
          id="image"
          type="url"
          placeholder="https://example.com/image.jpg"
          {...form.register("image")}
        />
        {form.formState.errors.image && (
          <p className="text-destructive text-sm">
            {form.formState.errors.image.message}
          </p>
        )}
      </div>

      <div className="space-y-3">
        <Label>Ingredients</Label>

        {form.formState.errors.ingredients?.root && (
          <p className="text-destructive text-sm">
            {form.formState.errors.ingredients.root.message}
          </p>
        )}

        {ingredients.map((_, index) => (
          <div key={index} className="flex gap-2">
            <Input
              placeholder={`Ingredient ${index + 1}`}
              {...form.register(`ingredients.${index}`)}
            />

            <Button
              type="button"
              size="icon"
              variant="outline"
              onClick={() => removeIngredient(index)}
              disabled={ingredients.length === 1}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addIngredient}
        >
          <Plus className="mr-2 size-4" />
          Add ingredient
        </Button>
      </div>

      <div className="space-y-3">
        <Label>Instructions</Label>

        {form.formState.errors.instructions?.root && (
          <p className="text-destructive text-sm">
            {form.formState.errors.instructions.root.message}
          </p>
        )}

        {instructions.map((_, index) => (
          <div key={index} className="flex gap-2">
            <Textarea
              placeholder={`Step ${index + 1}`}
              {...form.register(`instructions.${index}`)}
            />

            <Button
              type="button"
              size="icon"
              variant="outline"
              onClick={() => removeInstruction(index)}
              disabled={instructions.length === 1}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addInstruction}
        >
          <Plus className="mr-2 size-4" />
          Add instruction
        </Button>
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create recipe"}
      </Button>
    </form>
  );
}
